const fs = require("node:fs");
const { Resvg } = require("@resvg/resvg-js");
for (const [source, target, width] of [
  ["assets/icon.svg", "assets/tray.png", 36],
  ["assets/icon.svg", "assets/icon.png", 1024],
  ["docs/banner.svg", "docs/banner.png", 1800],
  ["docs/social.svg", "docs/social.png", 1280],
]) {
  const sourceSvg = fs
    .readFileSync(source, "utf8")
    .replace(/href="(skyline|icon)\.svg"/g, (_, name) => {
      const data = fs.readFileSync("docs/" + name + ".svg", "base64");
      return 'href="data:image/svg+xml;base64,' + data + '"';
    });
  const svg = new Resvg(sourceSvg, {
    fitTo: { mode: "width", value: width },
    font: { defaultFontFamily: "Arial" },
  });
  fs.writeFileSync(target, svg.render().asPng());
}
