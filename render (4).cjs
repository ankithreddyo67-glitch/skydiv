// Run via scripts/start.js. Only the test scenes receive the commands.
const { app, BrowserWindow } = require("electron");
const fs = require("node:fs"),
  path = require("node:path"),
  { spawn, execFileSync } = require("node:child_process"),
  { once } = require("node:events");
const { local } = require("../../app/commands");
const tmp = process.env.TEMP || require("node:os").tmpdir();
app.setPath("userData", path.join(tmp, "showcase-profile"));
app.commandLine.appendSwitch("force-device-scale-factor", "1");
app.disableHardwareAcceleration();
const fps = 24;
async function render() {
  const w = new BrowserWindow({
    width: 1440,
    height: 810,
    frame: false,
    enableLargerThanScreen: true,
    show: false,
    webPreferences: { backgroundThrottling: false },
  });
  await w.loadFile(path.join(__dirname, "index.html"));
  const run = (s) => w.webContents.executeJavaScript(s);
  await run(
    `Promise.all([...document.images].map(im => im.decode())).then(()=>Promise.all([document.fonts.load('600 32px DM'), document.fonts.load('italic 64px Instrument')])).then(()=>true)`,
  );
  const html = fs
    .readFileSync(path.join(__dirname, "../../app/bar.html"), "utf8")
    .split("<main>")[1]
    .split('<form id="settings"')[0];
  const speech = { orders: [], mix: [] };
  for (const [film, index, start] of [
    ["orders", 0, 0.13],
    ["orders", 1, 2.26],
    ["orders", 2, 7.89],
    ["mix", 3, 0.36],
    ["mix", 4, 5.78],
    ["mix", 3, 11.12],
  ]) {
    const wav = execFileSync("ffmpeg", [
      "-v",
      "error",
      "-i",
      path.join(tmp, "voice-" + index + ".wav"),
      "-ac",
      "1",
      "-ar",
      "24000",
      "-f",
      "s16le",
      "pipe:1",
    ]);
    for (let i = 0; i < wav.length; i += 2000) {
      let sum = 0;
      for (let j = i; j < Math.min(wav.length, i + 2000); j += 2)
        sum += (wav.readInt16LE(j) / 32768) ** 2;
      speech[film][Math.round(start * fps) + i / 2000] = Math.min(
        1,
        Math.sqrt(sum / 1000) * 7,
      );
    }
  }
  await run(
    "window.mountBar(" +
      JSON.stringify(html) +
      "," +
      JSON.stringify(speech) +
      ")",
  );
  const keys = [
    [2.1, "Press space"],
    [7.5, "Press right"],
    [12.9, "Press space"],
  ].map(([time, prompt]) => {
    const action = local(prompt, "en");
    if (action?.action !== "press") throw Error(prompt);
    return [time, action.text];
  });
  for (const [film, duration, poster] of [
    ["orders", 28, 10],
    ["mix", 16, 2.85],
  ]) {
    const out = path.join(tmp, film);
    const ff = spawn(
      "ffmpeg",
      [
        "-hide_banner",
        "-loglevel",
        "error",
        "-y",
        "-f",
        "image2pipe",
        "-framerate",
        String(fps),
        "-c:v",
        "mjpeg",
        "-i",
        "pipe:0",
        "-vf",
        "scale=in_range=full:out_range=tv,format=yuv420p",
        "-c:v",
        "libx264",
        "-threads",
        "6",
        "-crf",
        "16",
        "-preset",
        "fast",
        out + "-silent.mp4",
      ],
      { stdio: ["pipe", "ignore", "inherit"], windowsHide: true },
    );
    const exit = once(ff, "exit");
    for (let i = 0; i < duration * fps; i++) {
      await run(`window.frame("${film}",${i / fps},${JSON.stringify(keys)})`);
      const jpeg = (await w.webContents.capturePage()).toJPEG(96);
      if (film === "orders" && i === 336)
        fs.writeFileSync(path.join(tmp, "review.jpg"), jpeg);
      if (i === Math.round(poster * fps)) fs.writeFileSync(out + ".jpg", jpeg);
      if (!ff.stdin.write(jpeg)) await once(ff.stdin, "drain");
    }
    ff.stdin.end();
    if ((await exit)[0]) throw Error("Video encoding failed");
    console.log("Rendered", film);
  }
  w.destroy();
}
app
  .whenReady()
  .then(render)
  .then(() => app.quit())
  .catch((e) => {
    console.error(e);
    app.exit(1);
  });
