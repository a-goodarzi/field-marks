/* Optional behaviour for Field Marks. Load it once; the CSS works without it.

   data-open="id"        on a button: opens that <dialog>, or shows that .toast for a moment
   data-close            on a button: closes the dialog, toast or banner around it
   .btn.toggle           flips aria-pressed
   data-prev, data-next  move the .carousel with that id by one item
   .segmented            keeps one button pressed; data-choose gives any other group the same behaviour
   .menu[popover]        is placed next to the button that opened it, and closes when an item is picked
   [role=combobox]       suggests from the listbox named by aria-controls, with arrow keys and Enter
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

  // autocomplete: the field stays focused, the arrow keys move a highlight through the list
  var picking = false, made = 0;
  function listOf(input) {
    return input.matches && input.matches('[role="combobox"]') && document.getElementById(input.getAttribute("aria-controls"));
  }
  function shown(list) { return [].filter.call(list.querySelectorAll('[role="option"]'), function (o) { return !o.hidden; }); }
  function highlight(input, list, option) {
    list.querySelectorAll('[role="option"]').forEach(function (o) { o.setAttribute("aria-selected", o === option); });
    if (!option) return input.removeAttribute("aria-activedescendant");
    option.id = option.id || list.id + "-option-" + (++made);
    input.setAttribute("aria-activedescendant", option.id);
    option.scrollIntoView({ block: "nearest" });
  }
  function expand(input, list, open) {
    list.hidden = !open;
    input.setAttribute("aria-expanded", open);
    if (!open) highlight(input, list, null);
  }
  function suggest(input, everything) {
    var list = listOf(input), typed = everything ? "" : input.value.trim().toLowerCase();
    list.querySelectorAll('[role="option"]').forEach(function (o) { o.hidden = o.textContent.trim().toLowerCase().indexOf(typed) < 0; });
    highlight(input, list, null);
    expand(input, list, shown(list).length > 0);
  }
  function pick(input, option) {
    input.value = option.textContent.trim();
    picking = true; // the input event below must not open the list again
    changed(input);
    picking = false;
    expand(input, listOf(input), false);
  }
  document.addEventListener("input", function (event) {
    if (!picking && listOf(event.target) && event.target === document.activeElement) suggest(event.target);
  });
  document.addEventListener("keydown", function (event) {
    var input = event.target, list = listOf(input);
    if (!list) return;
    var options = shown(list), at = options.findIndex(function (o) { return o.id && o.id === input.getAttribute("aria-activedescendant"); });
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (list.hidden) { suggest(input, true); options = shown(list); at = -1; }
      var next = event.key === "ArrowDown" ? (at + 1) % options.length : (at <= 0 ? options.length : at) - 1;
      highlight(input, list, options[next]);
    } else if (event.key === "Enter" && !list.hidden && at >= 0) {
      event.preventDefault();
      pick(input, options[at]);
    } else if (event.key === "Escape" && !list.hidden) {
      event.preventDefault(); // close the list only, not the dialog around it
      expand(input, list, false);
    } else if (event.key === "Tab") expand(input, list, false);
  });
  // keep the focus in the field while a suggestion is pressed
  document.addEventListener("pointerdown", function (event) {
    if (event.target.closest && event.target.closest('[role="listbox"].options')) event.preventDefault();
  });
  document.addEventListener("click", function (event) {
    var option = event.target.closest && event.target.closest('.options [role="option"]');
    if (option) {
      var id = option.closest('[role="listbox"]').id;
      var input = document.querySelector('[role="combobox"][aria-controls="' + id + '"]');
      if (input) pick(input, option);
    } else if (listOf(event.target)) suggest(event.target, true);
  });
  document.addEventListener("focusout", function (event) {
    if (listOf(event.target)) expand(event.target, listOf(event.target), false);
  });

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
