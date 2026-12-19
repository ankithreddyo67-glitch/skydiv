// Exercise the real bar and a separate foreground process. The only command
// draws a local label. No screen, provider or mouse/keyboard input is used.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { tmpdir } = require("node:os");
const { spawn } = require("node:child_process");
const { once } = require("node:events");
const { setTimeout: wait } = require("node:timers/promises");
const { app, BrowserWindow } = require("electron");

assert.equal(process.platform, "darwin");
const profile = fs.mkdtempSync(path.join(tmpdir(), "opendive-mac-focus-"));
app.setPath("userData", profile);

async function until(predicate, message) {
  for (let i = 0; i < 120; i++) {
    if (await predicate()) return;
    await wait(25);
  }
  throw Error(message);
}

if (process.send) {
  // The target is a real, independent macOS application and window.
  app.whenReady().then(async () => {
    const target = new BrowserWindow({ width: 280, height: 160, show: false });
    await target.loadURL("data:text/html,<title>OpenDive test target</title>");
    target.show();
    app.focus({ steal: true });
    target.focus();
    await until(() => target.isFocused(), "Target did not take focus");
    process.on("disconnect", () => app.quit());
    process.send({ ready: true });
  });
} else {
  const driver = require("../app/native");
  app.getPreferredSystemLanguages = () => ["en-US"];
  fs.writeFileSync(
    path.join(profile, "preferences.json"),
    JSON.stringify({
      onboarded: true,
      provider: "ollama",
      autoListen: false,
      automaticUpdates: false,
    }),
  );
  require("../app/main");
  app.whenReady().then(async () => {
    let target;
    const timeout = setTimeout(() => {
      target?.kill();
      console.error("macOS focus test timed out");
      app.exit(1);
    }, 20000);
    try {
      let bar;
      await until(() => {
        bar = BrowserWindow.getAllWindows().find((win) =>
          win.webContents.getURL().endsWith("bar.html"),
        );
        return bar?.isVisible() && !bar.webContents.isLoading();
      }, "Bar did not appear");
      target = spawn(process.execPath, [__filename], {
        stdio: ["ignore", "ignore", "inherit", "ipc"],
      });
      await once(target, "message");
      await until(
        () => driver.active() === target.pid,
        "The test destination is not foreground",
      );
      const run = (script) => bar.webContents.executeJavaScript(script);
      let hides = 0;
      bar.on("hide", () => hides++);
      for (const label of ["First", "Second"]) {
        // Use the ordinary reopen entry point that records the previous app.
        app.emit("second-instance", {}, ["opendive"], profile, {
          waylandOnly: false,
        });
        await until(
          () => bar.isFocused() && driver.active() === process.pid,
          "The command field did not take keyboard focus",
        );
        await run(
          `input.value=${JSON.stringify("label " + label)};input.oninput();$("command").requestSubmit()`,
        );
        await until(
          () => driver.active() === target.pid && !bar.isFocused(),
          "The bar did not return focus to the same target",
        );
        await until(
          () => run('!busy && $("answer").textContent === "Done"'),
          "The local label did not complete",
        );
        assert(bar.isVisible() && bar.isAlwaysOnTop());
        assert.equal(hides, 0, "The command bar was hidden during the request");
      }
      console.log("macOS command bar returned focus twice without hiding");
    } catch (error) {
      console.error(error);
      process.exitCode = 1;
    } finally {
      clearTimeout(timeout);
      if (target?.connected) target.disconnect();
      app.exit(process.exitCode || 0);
    }
  });
}
