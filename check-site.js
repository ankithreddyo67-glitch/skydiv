// Check the version actually shipped by Pages, without executing any site JS.
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const { parse } = require("parse5");
// Inspect text nodes in the page body. Do not interpret metadata, scripts
// or stylesheets as user-facing copy.
function pageText(node) {
  if (node.nodeName === "#text") return node.value;
  if (["head", "style", "script", "template"].includes(node.nodeName))
    return "";
  return (node.childNodes || []).map(pageText).join(" ");
}
// Collect elements matching a predicate from a parsed document or fragment.
function findAll(node, test, hits = []) {
  if (node.tagName && test(node)) hits.push(node);
  for (const child of node.childNodes || []) findAll(child, test, hits);
  return hits;
}
const dir = path.join(__dirname, "../docs");
const base = "https://elreco.github.io/opendive/";
const read = (f) => fs.readFileSync(path.join(dir, f), "utf8");
const releases = "https://github.com/elreco/opendive/releases";
const readme = read("../README.md");
const landscape = read("banner.svg").match(
  /<image href="skyline\.svg"[^>]+>/,
)?.[0];
assert(
  landscape && !landscape.includes('preserveAspectRatio="none"'),
  "Keep the sunset round in the README banner",
);
assert(
  readme.includes("](" + releases + ")"),
  "Link to the full release history in the README",
);
assert.doesNotMatch(
  readme,
  /^#{1,6} +what['’]s new\b/im,
  "Keep release notes in GitHub Releases",
);
const manifest = read("sitemap.xml");
assert.match(read("indexnow.txt").trim(), /^[a-f0-9]{32}$/);
const sitemap = [...manifest.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const pages = new Map(),
  titles = new Set(),
  descriptions = new Set();
for (const file of fs.readdirSync(dir, { recursive: true })) {
  if (path.basename(file) !== "index.html") continue;
  const url = base + file.replaceAll("\\", "/").slice(0, -10);
  const html = read(file);
  const visible = pageText(parse(html));
  assert(visible.includes("Cua Driver"), file + " missing driver information");
  assert(!/\bxdotool\b/i.test(visible), file + " outdated input instructions");
  if (url === base || url === base + "fr/") {
    const intro = html.slice(
      html.indexOf('<div class="intro">'),
      html.indexOf('<div class="studio">'),
    );
    assert.match(intro, /href="#chatgpt">[^<]*ChatGPT/);
    assert.equal(html.split('id="chatgpt"').length, 2);
    for (const label of [
      "Codex CLI",
      "ChatGPT subscription · Codex",
      "Sign in",
    ])
      assert(visible.includes(label), file + " missing " + label);
  }
  const one = (regex) => {
    const hits = [...html.matchAll(regex)];
    assert.equal(hits.length, 1, file + " " + regex);
    return hits[0][1];
  };
  const canonical = one(/<link\s+rel="canonical"\s+href="([^"]+)"/g);
  assert.equal(canonical, url);
  assert.equal(one(/property="og:url"\s+content="([^"]+)"/g), url);
  const title = one(/<title>(.+?)<\/title>/g);
  const desc = one(/name="description"\s+content="([^"]+)"/g);
  assert(
    !titles.has(title) && !descriptions.has(desc),
    file + " duplicate metadata",
  );
  titles.add(title);
  descriptions.add(desc);
  one(/<h1(?:\s[^>]*)?>/g);
  assert(!/noindex/i.test(html), file);
  const graph = [
    ...html.matchAll(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
    ),
  ].flatMap(([, body]) => {
    const doc = JSON.parse(body);
    return doc["@graph"] || [doc];
  });
  const page = graph.find((n) => n["@id"] === url + "#page" && n.isPartOf);
  assert(page && page.url === url, file + " missing page entity");
  if (file === path.join("download", "index.html")) {
    const version = require("../package.json").version;
    const tags = [...html.matchAll(/href="([^"]+\/releases\/tag\/[^"]+)"/g)];
    assert(tags.length, "Missing release notes on the download page");
    for (const [, href] of tags) {
      assert.equal(
        href,
        releases + "/tag/v" + version,
        "Link release notes to the version offered for download",
      );
    }
    const items = page.mainEntity.itemListElement;
    assert.equal(items.length, 12);
    assert.equal(new Set(items.map((item) => item.url)).size, 12);
    for (const i of items) {
      assert(i.url.includes("/v" + version + "/"), i.url);
      assert(html.includes('href="' + i.url + '"'), "Missing link: " + i.url);
    }
  }
  for (const node of graph.flatMap((entry) => [entry, entry.video])) {
    if (node?.["@type"] !== "VideoObject") continue;
    assert.match(
      node.uploadDate,
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/,
      file + " needs a video upload time with timezone",
    );
    if (!url.startsWith(base + "demo/")) continue;
    assert(
      html.includes("<video") &&
        manifest.includes(node.contentUrl) &&
        node.transcript.length > 20,
      file,
    );
  }
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(ids.length, new Set(ids).size, file + " duplicate id");
  const refs = [
    ...html.matchAll(
      /<(a|img|link|use|script|source|track|video)\s[^>]*?\b(?:href|src|poster)="([^"]+)"/g,
    ),
  ].map(([, tag, href]) => ({ tag, dest: new URL(href, url) }));
  refs.push({
    tag: "meta",
    dest: new URL(one(/property="og:image"\s+content="([^"]+)"/g)),
  });
  pages.set(url, { ids, refs, html });
}
assert.deepEqual([...pages.keys()].sort(), sitemap.sort());
const guide = read("llms.txt");
for (const url of sitemap)
  assert(guide.includes("(" + url + ")"), "Missing from llms.txt: " + url);
const visited = new Set();
let count = 0;
function visit(url) {
  if (visited.has(url)) return;
  visited.add(url);
  for (const { tag, dest } of pages.get(url).refs) {
    if (dest.origin !== new URL(base).origin) continue;
    assert(dest.href.startsWith(base), dest.href);
    const anchor = dest.hash.slice(1);
    dest.hash = "";
    dest.search = "";
    const target = dest.href;
    count++;
    if (pages.has(target)) {
      if (anchor)
        assert(
          pages.get(target).ids.includes(decodeURIComponent(anchor)),
          url + " -> " + target + "#" + anchor,
        );
      if (tag === "a") visit(target);
    } else {
      const rel = decodeURIComponent(target.slice(base.length));
      assert(
        !target.endsWith("/") && fs.existsSync(path.join(dir, rel)),
        url + " -> " + target,
      );
    }
  }
}
visit(base);
assert.equal(
  visited.size,
  pages.size,
  "Pages unreachable through regular links",
);
for (const url of [base, base + "fr/"]) {
  for (const key of ["fr", "en", "x-default"])
    assert(
      pages
        .get(url)
        .html.includes(
          'hreflang="' +
            key +
            '" href="' +
            base +
            (key === "fr" ? "fr/" : "") +
            '"',
        ),
    );
}
// Keep a named, keyboard-operable play control on the demo players in both
// languages. players.js builds the controls, so inspect its markup and labels.
const players = read("players.js");
const controls = players.match(/player\.innerHTML = `([\s\S]*?)`;/)?.[1];
assert(controls, "Demo player controls are missing");
const elements = findAll(parse(controls), () => true);
const attr = (node, name) =>
  node.attrs.find((entry) => entry.name === name)?.value;
const hasClass = (node, name) =>
  (attr(node, "class") || "").split(/\s+/).includes(name);
const play = elements.find((node) => hasClass(node, "dp-play"));
assert.equal(play?.nodeName, "button", "Demo play control must be a button");
assert.equal(attr(play, "type"), "button");
const tabindex = attr(play, "tabindex");
assert(
  attr(play, "disabled") === undefined &&
    attr(play, "hidden") === undefined &&
    attr(play, "inert") === undefined &&
    attr(play, "aria-hidden")?.trim().toLowerCase() !== "true" &&
    !(tabindex && Number.parseInt(tabindex, 10) < 0),
  "Demo play control must stay focusable",
);
const labels = players.match(/const labels = \{([\s\S]*?)\};/)?.[1];
assert(labels, "Demo player labels are missing");
const playNames = {
  en: /button\(play, "Play"/.test(players) && "Play",
  fr: labels.match(/Play:\s*"([^"]+)"/)?.[1]?.trim(),
};
assert(
  /setAttribute\(\s*"aria-label",\s*name\s*\)/.test(players) &&
    /play\.onclick = toggle/.test(players),
  "Demo play control must keep its accessible name and click handler",
);
for (const [, target, value] of players.matchAll(
  /(\w+)\.tabIndex\s*=\s*(-?\d+)/g,
))
  assert(
    target === "player" || Number(value) >= 0,
    "Demo controls must stay in the tab order",
  );
for (const [file, lang] of [
  ["index.html", "en"],
  ["fr/index.html", "fr"],
]) {
  const html = read(file);
  assert(
    html.includes(`<html lang="${lang}"`) &&
      /<script[^>]+src="(?:\.\.\/)?players\.js/.test(html),
    file + " must load the demo player",
  );
  const videos = findAll(parse(html), (node) => node.nodeName === "video");
  assert(videos.length, file + " has no demo videos");
  for (const video of videos)
    assert(
      attr(video, "controls") !== undefined &&
        (attr(video, "aria-label") || "").trim() &&
        !attr(video, "tabindex"),
      file + " demo video must keep native controls and an accessible name",
    );
  assert(playNames[lang], file + " demo play control has no accessible name");
}
console.log(
  count + " local references checked across " + visited.size + " linked pages",
);
