/* Optional behaviour for Field Marks. Load it once; the CSS works without it.

   data-open="id"        on a button: opens that <dialog>, or shows that .toast for a moment
   data-close            on a button: closes the dialog, toast or banner around it
   .btn.toggle           flips aria-pressed
   .segmented            keeps one button pressed; data-choose gives any other group the same behaviour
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

  document.addEventListener("input", function (event) {
    if (event.target.type === "range") fill(event.target);
  });
  // the values change after a reset event, not during it
  document.addEventListener("reset", function (event) {
    setTimeout(function () { fillAll(event.target); });
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { fillAll(document); });
  else fillAll(document);

  document.addEventListener("click", function (event) {
    var button = event.target.closest && event.target.closest("button, [data-open], [data-close]");
    if (!button || event.defaultPrevented) return;
    if (button.matches(".segmented button, [data-choose] button, .btn.toggle")) press(button);
    if (button.hasAttribute("data-close")) close(button.closest("dialog, .toast, .banner"));
    if (button.dataset.open) open(button.dataset.open);
  });

  window.fieldMarks = { open: open, close: close, fill: fill };
})();
