// Suggest a package locally. A generic Mac user agent can be Intel or Apple silicon.
async function desktopTarget(nav) {
  const hints = nav.userAgentData;
  const ua = nav.userAgent || "";
  const platform = hints?.platform || nav.platform || "";
  if (
    hints?.mobile ||
    /Android|iPhone|iPad|iPod|CrOS|Windows Phone/i.test(ua) ||
    (/Mac/.test(platform) && nav.maxTouchPoints > 1)
  )
    return null;
  if (/Chrome OS|Android|iOS/i.test(platform)) return null;
  let os;
  if (/^Win/i.test(platform)) os = "win";
  else if (/^Mac/i.test(platform)) os = "mac";
  else if (/^Linux/i.test(platform)) os = "linux";
  else if (/Windows NT/i.test(ua)) os = "win";
  else if (/Macintosh/i.test(ua)) os = "mac";
  else if (/Linux/i.test(ua)) os = "linux";
  if (!os) return null;
  let arch;
  try {
    const cpu = await hints?.getHighEntropyValues?.([
      "architecture",
      "bitness",
      "wow64",
    ]);
    if (cpu?.bitness === "32" && !cpu.wow64) return { os };
    if (cpu?.architecture === "arm" && cpu.bitness === "64") arch = "arm64";
    if (cpu?.architecture === "x86" && (cpu.bitness === "64" || cpu.wow64))
      arch = "x64";
  } catch {
    // Browsers may withhold architecture information.
  }
  if (!arch && /arm64|aarch64/i.test(platform + " " + ua)) arch = "arm64";
  if (
    !arch &&
    os !== "mac" &&
    /Win64|WOW64|x86_64|amd64|\bx64\b/i.test(platform + " " + ua)
  )
    arch = "x64";
  return { os, arch };
}

if (typeof module !== "undefined") module.exports = desktopTarget;
else
  desktopTarget(navigator).then((target) => {
    if (!target) return;
    const name = { win: "Windows", mac: "macOS", linux: "Linux" }[target.os];
    const primary = document.getElementById("primary");
    const label = document.getElementById("action");
    const detail = document.getElementById("detail");
    const build = document.getElementById(target.os + "-" + target.arch);
    document.getElementById("other").hidden = false;
    if (!build) {
      primary.href = "#" + target.os;
      label.textContent = "Choose a " + name + " version";
      detail.textContent =
        target.os === "mac"
          ? "Check Apple menu → About This Mac for your chip."
          : "Check your processor in system settings.";
      return;
    }
    const link = build.querySelector("a");
    primary.href = link.href;
    label.textContent = "Download for " + name;
    detail.textContent = [
      build.querySelector(".chip").textContent,
      link.dataset.file,
      link.dataset.size,
    ].join(" · ");
    if (target.os !== "linux")
      detail.textContent +=
        target.os === "mac" ? " · Not notarized by Apple" : " · Unsigned";
    build.classList.add("suggested");
  });
