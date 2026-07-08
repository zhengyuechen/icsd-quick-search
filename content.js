(function () {
  "use strict";

  // ── Parse hash ──────────────────────────────────────────────
  // Expected format:  #elements=La%20O%20I  or  #elements=La+O+I
  var match = location.hash.match(/elements=([^&]*)/);
  if (!match) return; // no elements in hash → do nothing

  var elems = decodeURIComponent(match[1]).replace(/\+/g, " ").trim();
  if (!elems) return;

  console.log("[ICSD Auto-Fill] elements:", elems);

  // ── Helpers ─────────────────────────────────────────────────
  function norm(s) {
    return (s || "").replace(/\s+/g, " ").trim().toLowerCase();
  }

  function setVal(el, v) {
    if (!el) return;
    // a JSF <label for> can point at a wrapper, not the real <input> — dig for one
    if (!(el instanceof HTMLInputElement) && !(el instanceof HTMLTextAreaElement)) {
      var inner = el.querySelector && el.querySelector("input,textarea");
      if (inner) el = inner;
      else { try { el.value = v; } catch (e) {} return; }
    }
    var proto =
      el instanceof HTMLTextAreaElement
        ? HTMLTextAreaElement.prototype
        : HTMLInputElement.prototype;
    var desc = Object.getOwnPropertyDescriptor(proto, "value");
    if (desc && desc.set) desc.set.call(el, v);
    else el.value = v;
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }

  // Walk up from a label-like element to find the nearest text input
  function inputNear(labelText) {
    labelText = norm(labelText);

    // 1. Try <label for="...">
    var labs = [].slice.call(document.querySelectorAll("label"));
    for (var i = 0; i < labs.length; i++) {
      if (norm(labs[i].textContent).indexOf(labelText) === 0 && labs[i].htmlFor) {
        var e = document.getElementById(labs[i].htmlFor);
        if (e) {
          if (e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement) return e;
          var innerE = e.querySelector('input[type="text"],input:not([type]),textarea');
          if (innerE) return innerE;
        }
      }
    }

    // 2. Walk DOM near label-like elements
    var els = [].slice.call(
      document.querySelectorAll("label,span,td,th,div")
    );
    for (var j = 0; j < els.length; j++) {
      if (
        els[j].children.length < 3 &&
        norm(els[j].textContent).indexOf(labelText) === 0
      ) {
        var p = els[j];
        for (var up = 0; up < 5 && p; up++, p = p.parentElement) {
          var inp = p.querySelector(
            'input[type="text"],input:not([type])'
          );
          if (inp) return inp;
          var sib = p.nextElementSibling;
          while (sib) {
            if (sib.querySelector) {
              var s = sib.querySelector(
                'input[type="text"],input:not([type])'
              );
              if (s) return s;
            }
            sib = sib.nextElementSibling;
          }
        }
      }
    }
    return null;
  }

  function btnByText(t) {
    t = norm(t);
    var bs = [].slice.call(
      document.querySelectorAll(
        'button,a,input[type="submit"],input[type="button"]'
      )
    );
    for (var i = 0; i < bs.length; i++) {
      var l = norm(bs[i].textContent || bs[i].value);
      if (l === t || l.indexOf(t) === 0) return bs[i];
    }
    return null;
  }

  // ── Fill & submit (with retry for slow-loading pages) ──────
  var attempts = 0;
  var maxAttempts = 30; // 30 × 500ms = 15s max wait

  function tryFill() {
    attempts++;
    var comp = inputNear("composition");

    if (!comp) {
      if (attempts < maxAttempts) {
        setTimeout(tryFill, 500);
      } else {
        console.warn("[ICSD Auto-Fill] Composition field not found after 15s");
      }
      return;
    }

    // Fill composition
    setVal(comp, elems);

    // Fill number of elements
    var nel = inputNear("number of elements");
    if (nel) {
      setVal(nel, String(elems.split(/\s+/).length));
    }

    // Click Run Query
    var btn = btnByText("run query");
    if (btn) {
      btn.click();
      console.log("[ICSD Auto-Fill] Query submitted:", elems);
    } else {
      console.warn("[ICSD Auto-Fill] Run Query button not found — form filled, click manually");
    }

    // Clean hash so a page refresh doesn't re-trigger
    history.replaceState(null, "", location.pathname + location.search);
  }

  // Start after a short delay to let the page initialize
  setTimeout(tryFill, 1000);
})();
