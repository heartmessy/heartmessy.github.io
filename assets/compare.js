// Before/after slider: the range input drives the --pos custom property. No network, no storage.
document.querySelectorAll(".ba").forEach(function (box) {
  var range = box.querySelector("input[type=range]");
  if (!range) return;
  function update() { box.style.setProperty("--pos", range.value + "%"); }
  range.addEventListener("input", update);
  update();
});
