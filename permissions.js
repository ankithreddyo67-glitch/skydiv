const { accessSync, constants, readFileSync } = require("node:fs");
const { execFile } = require("node:child_process");
const path = require("node:path");
function available(file) {
  return (process.env.PATH || "").split(path.delimiter).some((dir) => {
    if (!dir) return false;
    try {
      accessSync(path.join(dir, file), constants.X_OK);
      return true;
    } catch {
      return false;
    }
  });
}
function permissions(
  platform,
  system,
  hypr,
  env = process.env,
  has = available,
  gnome = false,
) {
  if (platform === "darwin") {
    const mic = system.getMediaAccessStatus("microphone");
    const screen = system.getMediaAccessStatus("screen");
    return {
      input: system.isTrustedAccessibilityClient(false) ? "ready" : "allow",
      screen:
        screen === "granted"
          ? "ready"
          : screen === "restricted"
            ? "restricted"
            : "allow",
      mic:
        mic === "granted"
          ? "ready"
          : mic === "denied"
            ? "settings"
            : mic === "restricted"
              ? "restricted"
              : "allow",
      detail: "Allow Accessibility to click and type.",
    };
  }
  if (platform === "win32") {
    const mic = system?.getMediaAccessStatus?.("microphone");
    return {
      input: "test",
      screen: "test",
      mic:
        mic === "denied"
          ? "settings"
          : mic === "restricted"
            ? "restricted"
            : "test",
      detail: "Standard apps only. Windows protects elevated windows.",
    };
  }
  if (gnome) {
    const python = has("python3");
    return {
      input: python ? "test" : "help",
      screen: python ? "test" : "help",
      mic: "test",
      detail: python
        ? "Choose a display and turn on “Allow Remote Interaction”."
        : "Install python3 and recheck.",
      screenDetail: "Uses the same GNOME permission as desktop control.",
    };
  }
  const missing = (hypr ? ["hyprctl"] : []).filter((bin) => !has(bin));
  const unsupported = env.WAYLAND_DISPLAY && !hypr;
  const noDisplay = !hypr && !env.DISPLAY && !unsupported;
  return {
    input: unsupported || noDisplay || missing.length ? "help" : "test",
    screen:
      unsupported || noDisplay || (hypr && !has("grim")) ? "help" : "test",
    mic: "test",
    detail: unsupported
      ? "Use GNOME, Hyprland or an X11 session."
      : noDisplay
        ? "OpenDive needs an active desktop session."
        : missing.length
          ? "Install " + missing.join(", ") + " and recheck."
          : hypr
            ? "Hyprland tools found. Use one display."
            : "X11 input via Cua Driver.",
    screenDetail: unsupported
      ? "Screen sharing is unavailable in this Wayland session."
      : noDisplay
        ? "OpenDive needs an active desktop session."
        : hypr && !has("grim")
          ? "Install grim to capture your display."
          : null,
  };
}
// macOS shows the native prompt once per app identity. After a denial
// only the user can change the switch in Privacy & Security.
async function requestMicrophone(system, openSettings) {
  const status = system.getMediaAccessStatus("microphone");
  if (status === "granted") return;
  if (status === "restricted")
    throw Error("Microphone access is restricted by this Mac’s policy.");
  if (status !== "denied" && (await system.askForMediaAccess("microphone")))
    return;
  if (status === "denied" && openSettings) await openSettings();
  throw Error(
    "Turn on OpenDive in System Settings → Privacy & Security → Microphone. Then quit and reopen OpenDive.",
  );
}

const services = {
  input: "Accessibility",
  screen: "ScreenCapture",
  mic: "Microphone",
};
// Rebuilt ad-hoc-signed bundles can inherit stale privacy entries. Repair is
// an explicit user action, scoped to this installed app and one permission.
function installedBundleId(executable) {
  try {
    const plist = path.join(path.dirname(executable), "../Info.plist");
    const id =
      /<key>CFBundleIdentifier<\/key>\s*<string>([\w.-]+)<\/string>/.exec(
        readFileSync(plist, "utf8"),
      )?.[1];
    return id === "app.opendive.desktop" ? id : null;
  } catch {
    return null;
  }
}
async function repairAccess(kind, id, run = execFile) {
  if (!Object.hasOwn(services, kind) || id !== "app.opendive.desktop")
    throw Error("Can’t reset access for this installation.");
  await new Promise((resolve, reject) => {
    run(
      "/usr/bin/tccutil",
      ["reset", services[kind], id],
      { timeout: 5000 },
      (error) => {
        if (error)
          reject(Error("Couldn’t reset access. Change it in System Settings."));
        else resolve();
      },
    );
  });
}
module.exports = {
  permissions,
  requestMicrophone,
  installedBundleId,
  repairAccess,
};
