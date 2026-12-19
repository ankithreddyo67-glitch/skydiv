const fs = require("node:fs"),
  path = require("node:path"),
  { execFileSync } = require("node:child_process");
const tmp = process.env.TEMP || require("node:os").tmpdir();
const out = path.join(__dirname, "../../docs/demo");
const rate = 44100;
// A quiet plucked-key score, with a second groove after the skip command.
function music(name, duration) {
  const audio = new Float32Array(rate * duration);
  function note(at, midi, len, level) {
    const pitch = 440 * 2 ** ((midi - 69) / 12),
      tau = 2 * Math.PI;
    for (let i = 0; i < rate * len; i++) {
      const j = Math.round(at * rate) + i;
      if (j >= audio.length) break;
      const t = i / rate,
        angle = pitch * t * tau;
      const envelope =
        level *
        Math.min(t / 0.015, 1) *
        Math.exp((-3.8 * t) / len) *
        Math.min(1, (len - t) * 16);
      audio[j] +=
        envelope *
        (Math.sin(angle) +
          0.28 * Math.sin(angle * 2.005) +
          0.13 * Math.sin(angle * 3.01));
    }
  }
  function phrase(start, end, step, offset, volume) {
    const chords = [
      [53, 57, 60, 64, 69],
      [48, 55, 59, 64, 67],
      [50, 57, 60, 65, 69],
      [46, 53, 57, 62, 65],
    ];
    for (let k = 0; start + step * k < end; k++) {
      const at = start + step * k,
        chord = chords[Math.floor(k / 4) % 4],
        len = Math.min(end - at, step * 4);
      if (!(k % 4)) {
        note(at, chord[0] + offset - 12, len, volume);
        for (let n = 1; n < 4; n++)
          note(at + n * 0.022, chord[n] + offset, len, volume * 0.43);
      }
      note(
        at,
        chord[[2, 4, 3, 1, 2, 1, 3, 4][k % 8]] + offset + 12,
        len * 0.48,
        volume * 0.48,
      );
    }
  }
  if (name === "orders") {
    phrase(0, 9.44, 0.393, 0, 0.057);
    phrase(9.44, 24.9, 0.322, 0, 0.106);
    for (const [i, midi] of [41, 53, 60, 65, 69, 72, 76].entries())
      note(24.9 + i * 0.064, midi, 2.52, 0.11);
    for (let i = 0; i < 24; i++) {
      const t = 9.44 + i * 0.644;
      note(t, 41 + [0, -5, -3, -7][Math.floor(i / 2) % 4], 0.34, 0.101);
      note(t + 0.32, 93, 0.054, 0.021);
    }
    for (const t of [3.5, 5.86, 12.26, 14.44, 17.73, 21.42, 24.9]) {
      note(t, 77, 0.36, 0.065);
      note(t + 0.085, 84, 0.42, 0.05);
    }
  } else {
    phrase(2.1, 7.5, 0.3375, 0, 0.182);
    phrase(7.5, 12.9, 0.27, 5, 0.181);
    for (let t of [2.05, 7.45, 12.85]) note(t, 77, 0.14, 0.08);
  }
  const file = path.join(tmp, name + ".f32");
  fs.writeFileSync(file, Buffer.from(audio.buffer));
  return file;
}
for (const [film, duration, voices] of [
  [
    "orders",
    28,
    [
      [0, 0.13],
      [1, 2.26],
      [2, 7.89],
    ],
  ],
  [
    "mix",
    16,
    [
      [3, 0.36],
      [4, 5.78],
      [3, 11.12],
    ],
  ],
]) {
  const input = path.join(tmp, film + "-silent.mp4");
  const dest = path.join(out, film);
  fs.copyFileSync(path.join(tmp, film + ".jpg"), dest + ".jpg");
  const args = [
    "-f",
    "f32le",
    "-ar",
    String(rate),
    "-ac",
    "1",
    "-i",
    music(film, duration),
  ];
  const filters = [];
  voices.forEach(([index, at], i) => {
    args.push("-i", path.join(tmp, "voice-" + index + ".wav"));
    filters.push(
      "[" +
        (i + 2) +
        ":a]aresample=44100,highpass=f=85,volume=1.08,adelay=" +
        Math.round(1000 * at) +
        ":all=1[v" +
        i +
        "]",
    );
  });
  filters.push(
    "[1:a]" +
      voices.map((_, i) => "[v" + i + "]").join("") +
      "amix=inputs=" +
      (1 + voices.length) +
      ":duration=first:normalize=0,alimiter=limit=0.93:latency=1[a]",
  );
  execFileSync("ffmpeg", [
    "-v",
    "error",
    "-y",
    "-i",
    input,
    ...args,
    "-filter_complex",
    filters.join(";"),
    "-map",
    "0:v",
    "-map",
    "[a]",
    "-c:v",
    "copy",
    "-c:a",
    "aac",
    "-b:a",
    "160k",
    "-movflags",
    "+faststart",
    dest + ".mp4",
  ]);
}
execFileSync("ffmpeg", [
  "-v",
  "error",
  "-y",

  "-i",
  path.join(out, "orders.mp4"),
  "-filter_complex",
  "setpts=.50*PTS,fps=8,scale=672:-2:flags=lanczos,split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle",
  "-loop",
  "0",
  path.join(out, "opendive.gif"),
]);
