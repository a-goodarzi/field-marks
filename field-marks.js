/* Optional behaviour for Field Marks. Load it once; the CSS works without it.

   data-open="id"        on a button: opens that <dialog>, or shows that .toast for a moment
   data-close            on a button: closes the dialog, toast or banner around it
   .btn.toggle           flips aria-pressed
   data-prev, data-next  move the .carousel with that id by one item
   .segmented            keeps one button pressed; data-choose gives any other group the same behaviour
   .menu[popover]        is placed next to the button that opened it, and closes when an item is picked
   data-clear            empties the field in the same .search
   data-step="1"         raises (or with -1 lowers) the number in the same .stepper
   input[type=range]     gets --fill, so the part before the thumb is coloured

   Toggles and choices fire a bubbling "change" event, so the page can react.
   One listener on the document does it all, so elements added later work too. To handle a click
   yourself, call event.preventDefault() in your own handler. */
(function () {
  if (typeof document === "undefined" || window.fieldMarks) return;
  var timers = new WeakMap();

  function open(id) {
    var target = document.getElementById(id);
    if (!target) return console.warn('field-marks: no element with id "' + id + '"');
    if (target.tagName === "DIALOG") { if (!target.open) target.showModal(); return; }
    target.hidden = false;
    clearTimeout(timers.get(target));
    if (target.classList.contains("toast")) {
      timers.set(target, setTimeout(function () { target.hidden = true; }, Number(target.dataset.duration) || 2000));
    }
  }

  function close(target) {
    if (typeof target === "string") target = document.getElementById(target);
    if (!target) return;
    if (target.tagName === "DIALOG") target.close(); else target.hidden = true;
  }

  function press(button) {
    var group = button.closest(".segmented, [data-choose]");
    if (group) {
      if (button.getAttribute("aria-pressed") === "true") return;
      group.querySelectorAll("button").forEach(function (other) { other.setAttribute("aria-pressed", other === button); });
    } else {
      button.setAttribute("aria-pressed", button.getAttribute("aria-pressed") !== "true");
    }
    button.dispatchEvent(new Event("change", { bubbles: true }));
  }

  // how far along a slider is. Firefox colours that part by itself; other browsers need this
  function fill(slider) {
    if (typeof slider === "string") slider = document.getElementById(slider);
    if (!slider) return;
    var min = Number(slider.min || 0), max = Number(slider.max || 100);
    slider.style.setProperty("--fill", (max > min ? (slider.value - min) / (max - min) * 100 : 0) + "%");
  }
  function fillAll(root) { root.querySelectorAll('input[type="range"]').forEach(fill); }

  // a stepper button that cannot go further says so. aria-disabled, not disabled: focus stays on it
  function limits(input) {
    var box = input.closest(".stepper");
    if (!box) return;
    box.querySelectorAll("[data-step]").forEach(function (button) {
      var end = Number(button.dataset.step) < 0 ? input.min : input.max;
      var reached = end !== "" && input.value !== "" && (Number(button.dataset.step) < 0 ? Number(input.value) <= Number(end) : Number(input.value) >= Number(end));
      button.setAttribute("aria-disabled", reached);
    });
  }
  function changed(input) {
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }
  function step(button) {
    var input = button.closest(".stepper") && button.closest(".stepper").querySelector("input");
    if (!input || input.disabled || input.readOnly) return;
    var by = Number(button.dataset.step), before = input.value;
    if (by > 0) input.stepUp(by); else input.stepDown(-by);
    if (input.value !== before) changed(input);
  }
  function clear(button) {
    var input = button.closest(".search") && button.closest(".search").querySelector("input");
    if (!input) return;
    input.value = "";
    changed(input);
    input.focus();
  }

  document.addEventListener("input", function (event) {
    if (event.target.type === "range") fill(event.target);
    if (event.target.type === "number") limits(event.target);
  });
  // the values change after a reset event, not during it
  document.addEventListener("reset", function (event) {
    setTimeout(function () { ready(event.target); });
  });
  function ready(root) {
    fillAll(root);
    root.querySelectorAll(".stepper input").forEach(limits);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { ready(document); });
  else ready(document);

  // a .menu sits under the button that opened it, or above when there is no room below
  var openers = new WeakMap(), openMenus = new Set();
  function place(menu) {
    var opener = openers.get(menu) || document.querySelector('[popovertarget="' + menu.id + '"]');
    if (!opener) return;
    var at = opener.getBoundingClientRect(), gap = 4, edge = 8;
    var width = menu.offsetWidth, height = menu.offsetHeight, root = document.documentElement;
    var left = getComputedStyle(opener).direction === "rtl" ? at.right - width : at.left;
    var top = at.bottom + gap;
    if (top + height > root.clientHeight - edge && at.top - gap - height >= edge) top = at.top - gap - height;
    menu.style.margin = "0";
    menu.style.inset = "auto";
    menu.style.left = Math.max(edge, Math.min(left, root.clientWidth - width - edge)) + "px";
    menu.style.top = Math.max(edge, Math.min(top, root.clientHeight - height - edge)) + "px";
  }
  // toggle does not bubble, so listen on the way down
  document.addEventListener("toggle", function (event) {
    var menu = event.target;
    if (!menu.classList || !menu.classList.contains("menu")) return;
    if (event.newState === "open") { openMenus.add(menu); place(menu); } else openMenus.delete(menu);
  }, true);
  function replaceMenus() { openMenus.forEach(place); }
  window.addEventListener("scroll", replaceMenus, true);
  window.addEventListener("resize", replaceMenus);

  function slide(id, by) {
    var row = document.getElementById(id), item = row && row.firstElementChild;
    if (!item) return;
    var step = item.getBoundingClientRect().width + (parseFloat(getComputedStyle(row).columnGap) || 0);
    row.scrollBy({ left: by * step * (getComputedStyle(row).direction === "rtl" ? -1 : 1) });
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest && event.target.closest("button, [data-open], [data-close], .menu a");
    if (!button || event.defaultPrevented) return;
    var target = button.getAttribute("popovertarget");
    if (target && document.getElementById(target)) openers.set(document.getElementById(target), button);
    var menu = button.closest(".menu[popover]");
    if (menu && menu.matches(":popover-open")) menu.hidePopover();
    if (button.matches(".segmented button, [data-choose] button, .btn.toggle")) press(button);
    if (button.hasAttribute("data-close")) close(button.closest("dialog, .toast, .banner"));
    if (button.dataset.open) open(button.dataset.open);
    if (button.dataset.prev) slide(button.dataset.prev, -1);
    if (button.dataset.next) slide(button.dataset.next, 1);
    if (button.dataset.step) step(button);
    if (button.hasAttribute("data-clear")) clear(button);
  });

  window.fieldMarks = { open: open, close: close, fill: fill };
})();
