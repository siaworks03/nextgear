/* ==========================================================
   Next Gear — Premium Attire
   1) Subtle 3D tilt on the logo (mouse on desktop, gyro on Android)
   2) Branded fallback if the logo image fails to load
   ========================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1) Logo tilt ---------- */
  var tilt = document.querySelector("[data-tilt]");
  var MAX_DEG = 9;
  var frame = null;
  var nextX = 0;
  var nextY = 0;

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }

  function apply() {
    frame = null;
    tilt.style.setProperty("--ry", (nextX * MAX_DEG).toFixed(2) + "deg");
    tilt.style.setProperty("--rx", (-nextY * MAX_DEG).toFixed(2) + "deg");
  }

  function setTilt(x, y) {
    nextX = clamp(x, -1, 1);
    nextY = clamp(y, -1, 1);
    if (frame === null) frame = requestAnimationFrame(apply);
  }

  if (tilt && !reduceMotion) {
    // Mouse / pen: tilt toward the pointer
    window.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var cx = window.innerWidth / 2;
      var cy = window.innerHeight / 2;
      setTilt((e.clientX - cx) / cx, (e.clientY - cy) / cy);
    });

    document.documentElement.addEventListener("mouseleave", function () {
      setTilt(0, 0);
    });

    // Phones with a gyro (Android/Chrome). iOS needs a permission prompt, so it is skipped.
    var needsPermission =
      typeof DeviceOrientationEvent !== "undefined" &&
      typeof DeviceOrientationEvent.requestPermission === "function";

    if ("DeviceOrientationEvent" in window && !needsPermission) {
      window.addEventListener("deviceorientation", function (e) {
        if (e.gamma === null || e.beta === null) return;
        // gamma: left/right, beta: front/back (phone held upright is roughly 50°)
        setTilt(e.gamma / 28, (e.beta - 50) / 28);
      });
    }
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- 2) Logo image fallback ---------- */
  var logo = document.querySelector(".logo-disc img");

  function showFallback() {
    if (!logo || logo.dataset.failed) return;
    logo.dataset.failed = "true";
    var box = document.createElement("div");
    box.className = "logo-fallback";
    box.setAttribute("role", "img");
    box.setAttribute("aria-label", logo.alt);
    box.textContent = "NEXTGEAR";
    logo.replaceWith(box);
  }

  if (logo) {
    logo.addEventListener("error", showFallback);
    if (logo.complete && logo.naturalWidth === 0) showFallback();
  }
})();
