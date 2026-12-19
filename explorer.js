// Playback only. No model calls, device access, or telemetry.
const byId = (id) => document.getElementById(id);
const samples = JSON.parse(byId("observations").textContent);
const screenPicker = byId("screen");
const modelPicker = byId("model");
const illustrations = new Map([
  ["command", "samples/command.svg"],
  ["connect", "samples/connect.svg"],
  ["gemini", "samples/gemini.svg"],
  ["listening", "samples/listening.svg"],
  ["openrouter", "samples/openrouter.svg"],
  ["permissions", "samples/permissions.svg"],
  ["preferences", "samples/preferences.svg"],
]);
function drawPoint() {
  const { screen, target, box, width, height, trials } =
    samples[screenPicker.value];
  const { x, y, ms, hit } = trials[modelPicker.value];
  const [x1, y1, x2, y2] = box;
  const img = byId("fixture");
  const sample = byId("sample");
  sample.style.width = Math.min(510, (460 * width) / height) + "px";
  sample.style.aspectRatio = width + " / " + height;
  if (!illustrations.has(screen)) throw Error("Unknown illustration");
  img.src = illustrations.get(screen);
  img.alt = "OpenDive illustration showing the " + target;
  const position = (el, left, top) => {
    el.style.left = (100 * left) / width + "%";
    el.style.top = (100 * top) / height + "%";
  };
  const region = byId("region");
  position(region, x1, y1);
  region.style.width = (100 * (x2 - x1 + 1)) / width + "%";
  region.style.height = (100 * (y2 - y1 + 1)) / height + "%";
  position(byId("point"), x, y);
  const result = byId("measured");
  result.textContent = `${hit ? "Inside" : "Outside"} the control  ·  ${ms.toLocaleString("en-US")} ms  ·  Pixel [${x}, ${y}]`;
  result.classList.toggle("outside", !hit);
}
screenPicker.addEventListener("change", drawPoint);
modelPicker.addEventListener("change", drawPoint);
drawPoint();
document.querySelector(".explorer").hidden = false;
