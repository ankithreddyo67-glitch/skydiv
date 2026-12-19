// The speaker is the person asking. OpenDive's replies appear on screen.
const { KokoroTTS } = require("kokoro-js");
const path = require("node:path");
const tmp = process.env.TEMP || require("node:os").tmpdir();
const requests = [
  "Check my Amazon orders.",
  "Add the delivered studio gear to my expense sheet, then draft a reimbursement email.",
  "Don't send it.",
  "Press space.",
  "Press right.",
];
async function render() {
  const tts = await KokoroTTS.from_pretrained(
    "onnx-community/Kokoro-82M-v1.0-ONNX",
    { dtype: "q8", device: "cpu" },
  );
  for (const [i, line] of requests.entries()) {
    const wav = await tts.generate(line, { voice: "af_heart", speed: 1.04 });
    await wav.save(path.join(tmp, "voice-" + i + ".wav"));
    console.log(line, wav.audio.length / wav.sampling_rate);
  }
}
render().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
