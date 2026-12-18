// Theme color: the user picks an accent color, it is saved in localStorage.
(function () {
  var DEFAULT_COLOR = "#1f5f8b";
  var KEY = "task-manager-theme-color";

  function applyColor(color) {
    document.documentElement.style.setProperty("--accent", color);
  }

  function loadColor() {
    try {
      return localStorage.getItem(KEY) || DEFAULT_COLOR;
    } catch (e) {
      return DEFAULT_COLOR;
    }
  }

  function saveColor(color) {
    try {
      localStorage.setItem(KEY, color);
    } catch (e) {
      /* storage not available: the color just is not remembered */
    }
  }

  applyColor(loadColor());

  document.addEventListener("DOMContentLoaded", function () {
    var picker = document.getElementById("theme-color");
    var reset = document.getElementById("theme-reset");
    if (!picker) return;
    picker.value = loadColor();
    picker.addEventListener("input", function () {
      applyColor(picker.value);
      saveColor(picker.value);
    });
    if (reset) {
      reset.addEventListener("click", function () {
        picker.value = DEFAULT_COLOR;
        applyColor(DEFAULT_COLOR);
        saveColor(DEFAULT_COLOR);
      });
    }
  });
})();
