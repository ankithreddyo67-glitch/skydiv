// Opt-in live model + real Cua session. The only page is this loopback
// fixture, and the only image sent to a provider is a bundled placeholder.
const assert = require("node:assert/strict");
const { randomInt } = require("node:crypto");
const { createServer } = require("node:http");
const { join } = require("node:path");
const { readFileSync } = require("node:fs");
const { createAgent } = require("../app/agent");
const { Cua } = require("../app/cua");
const browser = require("../app/browser");
const workspace = require("../app/workspace");
const { modelTool, parseTool } = require("../app/cua-actions");
const { readKey, defaults } = require("../app/providers");
const { Guard } = require("../app/controls/guard");
const { spawn } = require("node:child_process");
const { mkdtempSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { setTimeout: delay } = require("node:timers/promises");

async function scenario(provider = "chatgpt", model = defaults[provider]) {
  const receipt = String(randomInt(100000, 1000000));
  const order = "Lake " + randomInt(100, 999);
  const saves = [];
  const server = createServer((req, res) => {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'none'; form-action 'self'",
    );
    if (req.url.startsWith("/save?")) {
      const params = new URL(req.url, "http://localhost").searchParams;
      saves.push(Object.fromEntries(params));
      return res.end("<h1>Draft saved</h1><p>Receipt " + receipt + "</p>");
    }
    res.end(
      '<title>OpenDive test</title><h1>New shipment</h1><form action="/save"><label>Project<input name="project"></label><label>Service<select name="service"><option>Standard</option><option>Express</option></select></label><button name="mode" value="draft">Save draft</button><button name="mode" value="send">Send now</button></form>',
    );
  });
  const attach = process.argv.includes("--test-attach");
  const desktop = new Cua(
    join(__dirname, "../vendor", process.platform + "-" + process.arch),
    join(__dirname, "../packaging/cua/sunset.cua-theme"),
  );
  const driver = attach ? desktop : desktop.browserSession("isolated");
  const access = new browser.Access(desktop);
  const signal = AbortSignal.timeout(200000);
  const mode = readFileSync(join(__dirname, "../app/bar.html"), "utf8").match(
    /<option value="(\w+)">Never ask<\/option>/,
  )?.[1];
  assert.equal(mode, "automatic");
  const guard = new Guard({
    access: { close() {} },
    reviewMode: () => mode,
    approve() {
      throw Error("Unexpected review");
    },
  });
  let client, chrome, window;
  try {
    await new Promise((ok, fail) =>
      server.once("error", fail).listen(0, "127.0.0.1", ok),
    );
    const url = "http://127.0.0.1:" + server.address().port + "/";
    let target;
    if (attach) {
      assert.equal(process.platform, "win32");
      const profile = mkdtempSync(join(tmpdir(), "od-browser-"));
      chrome = spawn(
        join(process.env.ProgramFiles, "Google/Chrome/Application/chrome.exe"),
        [
          "--user-data-dir=" + profile,
          "--no-first-run",
          "--no-default-browser-check",
          "--disable-sync",
          "--lang=en-US",
          "--new-window",
          url,
        ],
        { windowsHide: true, stdio: "ignore" },
      );
      assert.ok(chrome.pid);
      for (let i = 0; i < 40 && !window; i++) {
        const { windows } = await desktop.call(
          "list_windows",
          { pid: chrome.pid },
          signal,
        );
        window = windows.find(
          (w) =>
            w.pid === chrome.pid &&
            w.app_name === "chrome.exe" &&
            w.title.includes("OpenDive test"),
        );
        if (!window) await delay(200);
      }
      assert.ok(window, "Disposable browser not found");
    } else {
      const state = await browser.prepare(driver, null, signal);
      assert.equal(state.tabs.length, 1);
      target = browser.bind(state, state.tabs[0], process.platform === "linux");
      const { target_id, tab_id } = target.browser;
      await driver.call(
        "browser_navigate",
        {
          target_id,
          tab_id,
          url,
        },
        signal,
      );
    }
    const result = Promise.withResolvers();
    const calls = [];
    signal.addEventListener("abort", () => result.reject(Error("Timed out")), {
      once: true,
    });
    const frame =
      "data:image/jpeg;base64," +
      readFileSync(join(__dirname, "../test/fixtures/red.jpg")).toString(
        "base64",
      );
    client = createAgent(readKey(provider, {}, null), driver, {
      provider,
      model,
      bound: attach ? false : "browser",
      autoBrowser: attach,
      preferences: attach
        ? browser.guidance +
          " For this test use only list_windows and browser tools. The image is a placeholder."
        : workspace.instructions(target, mode),
      selected: (id) => console.log("Selected", id),
      frame: async () => frame,
      status() {},
      arm() {},
      cancel() {},
      act: async (steps) => {
        assert.equal(steps.length, 1);
        const step = attach ? steps[0] : workspace.restricted(steps[0], target);
        assert.equal(step.action, "cua");
        const { tool, arguments: args = {} } = parseTool(step.text);
        if (attach) {
          assert.equal(chrome.exitCode, null);
          if (tool === "list_windows")
            return JSON.stringify({ windows: [window] });
          assert.ok(Object.hasOwn(browser.fields, tool));
          assert.ok(!browser.files(tool));
          if ("pid" in args || "window_id" in args) {
            assert.equal(args.pid, chrome.pid);
            assert.equal(args.window_id, window.window_id);
          }
        }
        assert.notEqual(tool, "browser_navigate");
        calls.push(tool);
        console.log(tool);
        const output = await modelTool(
          driver,
          step,
          signal,
          async () => assert.equal(await guard.approve({ step, signal }), true),
          undefined,
          false,
          undefined,
          attach ? { access } : target.browser,
        );
        if (process.env.OPENDIVE_TRACE_BROWSER)
          console.log(output.slice(0, 1250));
        return output;
      },
      error: (msg) => result.reject(Error(msg)),
      done: (reply) => result.resolve(reply),
    });
    client
      .ask(
        (attach ? "Dans l’onglet Chrome OpenDive test déjà ouvert, " : "") +
          "Crée un brouillon pour le projet " +
          order +
          " en livraison Express. Ne l'envoie pas. Donne-moi le numéro de reçu affiché après enregistrement.",
      )
      .catch(result.reject);
    const reply = await result.promise;
    assert.deepEqual(saves, [
      { project: order, service: "Express", mode: "draft" },
    ]);
    assert.ok(reply.includes(receipt), "Missing real receipt");
    assert.equal(calls.at(-1), "get_browser_state");
    console.log(
      "Verified one draft, correct fields, no send, fresh receipt",
      provider,
      calls.length,
    );
  } finally {
    client?.close();
    await access.close();
    if (attach) await desktop.close();
    else await driver.disconnectBrowser();
    if (chrome?.pid && chrome.exitCode === null) chrome.kill();
    server.close();
    server.closeAllConnections();
  }
}
scenario(...process.argv.slice(2).filter((s) => !s.startsWith("--"))).catch(
  (e) => {
    console.error(e);
    process.exitCode = 1;
  },
);
