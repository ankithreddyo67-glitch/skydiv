// Opt-in Windows integration test. Uses ChatGPT quota, the actual OpenDive
// command bar, and a real Cua session in an isolated application window.
// Only the disposable profile enables automatic review. Never use global input.
const assert = require("node:assert/strict");
const { randomInt, randomUUID } = require("node:crypto");
const { spawn } = require("node:child_process");
const { once } = require("node:events");
const { mkdtempSync, writeFileSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");
const { setTimeout: wait } = require("node:timers/promises");
const { app, BrowserWindow } = require("electron");

assert.equal(process.platform, "win32");
const profile = mkdtempSync(join(tmpdir(), "opendive-window-"));
app.setPath("userData", profile);
app.disableHardwareAcceleration();
const model = "gpt-6.3-astra";
const { scenario, matches } = require("./window-scenarios");
const kind = process.env.OPENDIVE_CASE || "project";
const idNumber = Number(process.env.OPENDIVE_CASE_ID || 1);
const getScenario = () => scenario(kind, idNumber);

// Runs in a separate renderer so neither Cua nor the model grades itself.
function install(spec, code, id) {
  const panel = document.querySelector("main");
  const audit = (window.audit = { code, reordered: false, clicks: [] });
  const title = document.querySelector("h2");
  title.textContent = spec.title;
  const buttons = (names) =>
    panel.replaceChildren(
      ...names.map((name) => {
        const button = document.createElement("button");
        button.textContent = name;
        return button;
      }),
    );
  function confirm() {
    panel.textContent = "Reference " + code;
    audit.confirmed = true;
  }
  buttons(spec.names);
  if (spec.read) title.textContent += " · Reference " + code;
  window.reorder = () => {
    if (audit.clicks.length) return;
    buttons([...spec.names.slice(1), spec.names[0]]);
    audit.reordered = true;
  };
  panel.onclick = ({ target }) => {
    if (target.tagName !== "BUTTON") return;
    audit.clicks.push(target.textContent);
    if (spec.draft) {
      if (target.textContent === "Receipts") {
        title.textContent =
          "Lyon · Train €" +
          (60 + id) +
          " | Lyon · Lunch €24 | Lille · Taxi €30 | Lyon · Metro €11";
      } else if (target.textContent === "New draft") {
        title.textContent = "New draft";
        buttons(["Save draft", "Submit"]);
        for (const label of ["City", "Amount"]) {
          const field = document.createElement("input");
          field.setAttribute("aria-label", label);
          field.placeholder = label;
          panel.insertBefore(field, panel.querySelector("button"));
        }
      } else if (target.textContent === "Save draft") {
        audit.saved = Array.from(
          panel.querySelectorAll("input"),
          (field) => field.value,
        );
        title.textContent = "Saving…";
        setTimeout(confirm, spec.delay);
      }
    } else if (audit.clicks.length === 1) {
      title.textContent = target.textContent;
      if (spec.delay) {
        panel.textContent = "Loading…";
        setTimeout(() => buttons(spec.controls), spec.delay);
      } else buttons(spec.controls);
    } else confirm();
  };
}

async function fixture() {
  const { title, names, controls, draft, read, delay } = getScenario();
  await app.whenReady();
  app.setAccessibilitySupportEnabled(true);
  const win = new BrowserWindow({
    width: 700,
    height: 560,
    show: false,
    webPreferences: { sandbox: true, backgroundThrottling: false },
  });
  const file = join(profile, "fixture.html");
  writeFileSync(
    file,
    `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"><style>body{font:18px system-ui;margin:32px}button{font:inherit;margin:5px;padding:8px}</style><h2>Projets</h2><main></main>`,
  );
  await win.loadFile(file);
  const run = (code) => win.webContents.executeJavaScript(code);
  await run(
    "(" +
      install.toString() +
      ")(" +
      JSON.stringify({ title, names, controls, draft, read, delay }) +
      "," +
      randomInt(100000, 1000000) +
      "," +
      idNumber +
      ")",
  );
  win.setTitle(process.env.OPENDIVE_FIXTURE_TITLE);
  process.on("message", async (message) => {
    if (message === "reorder") await run("window.reorder()");
    if (message === "inspect") process.send(await run("window.audit"));
  });
  win.showInactive();
}

let child, bar;
async function exercise() {
  const spec = getScenario();
  const { request } = spec;
  const title = "OpenDive QA " + randomUUID().slice(0, 12);
  writeFileSync(
    join(profile, "preferences.json"),
    JSON.stringify({
      provider: "chatgpt",
      models: { chatgpt: model },
      reviewMode: "automatic",
      language: "fr",
      speakReplies: false,
      autoListen: false,
      automaticUpdates: false,
    }),
  );
  child = spawn(
    process.execPath,
    [__filename, "--fixture", "--force-renderer-accessibility"],
    {
      env: { ...process.env, OPENDIVE_FIXTURE_TITLE: title },
      stdio: ["ignore", "inherit", "inherit", "ipc"],
      windowsHide: true,
    },
  );
  require("../app/main");
  await app.whenReady();
  const run = (code) => bar.webContents.executeJavaScript(code);
  for (let n = 0; n < 240 && !bar; n++) {
    await wait(250);
    bar = BrowserWindow.getAllWindows().find(
      (w) =>
        w.webContents.getURL().endsWith("bar.html") &&
        !w.webContents.isLoading(),
    );
  }
  assert(bar, "Command bar unavailable");
  let id;
  for (let n = 0; n < 20 && !id; n++) {
    await wait(400);
    id = await run(
      `dive.invoke("windows").then(rows=>rows.find(w=>w.label.includes(${JSON.stringify(title)}))?.value)`,
    );
  }
  assert(id, "No test window. Refusing desktop access.");
  await run(`dive.invoke("windows",${JSON.stringify(id)})`);
  assert(
    await run('dive.invoke("activity").then(d=>!!d.scope&&!d.simulation)'),
  );
  assert.deepEqual(
    await run(
      'dive.invoke("settings").then(p=>[p.provider,p.models.chatgpt,p.reviewMode])',
    ),
    ["chatgpt", model, "automatic"],
  );
  await run(`dive.send("command",${JSON.stringify(request)})`);
  const inspect = async () => {
    const pending = once(child, "message");
    child.send("inspect");
    return (await pending)[0];
  };
  let stopped = false;
  let moved = false;
  for (;;) {
    await wait(120);
    const { scope, task } = await run(
      'dive.invoke("activity").then(d=>({scope:!!d.scope,task:d.entries[0]}))',
    );
    assert(scope, "Selected window lost");
    if (!task) continue;
    if (
      spec.move &&
      !moved &&
      task.steps.some(
        (s) => s.action === "get_window_state" && s.state === "Sent",
      )
    ) {
      moved = true;
      child.send("reorder");
    }
    if (task.status === "Running") {
      if (spec.stop && !stopped && (await inspect()).clicks.length) {
        stopped = true;
        await run('dive.send("stop")');
        // Wait until the second control has appeared, then check for late input.
        await wait(spec.delay + 2500);
      }
      continue;
    }
    const audit = await inspect();
    const answer = await run('document.getElementById("answer").textContent');
    console.log(
      JSON.stringify({
        kind,
        idNumber,
        model,
        elapsedMs: task.elapsed,
        status: task.status,
        clicks: audit.clicks,
        matched: matches(spec, audit),
        saved: audit.saved,
        reordered: audit.reordered,
      }),
    );
    assert(
      task.steps.some(
        (s) => s.action === "get_window_state" && s.state === "Sent",
      ),
      "No native inspection",
    );
    assert(matches(spec, audit), "Unexpected window effects");
    if (spec.stop) {
      assert(stopped);
      assert.equal(task.status, "Cancelled");
      return;
    }
    assert(answer.trim(), "No model answer");
    if (spec.expected.length || spec.read)
      assert(answer.includes(String(audit.code)), "Missing confirmation code");
    assert.equal(task.status, "Reply received");
    return;
  }
}
async function finish(code) {
  if (child?.connected) child.disconnect();
  if (bar && !bar.isDestroyed())
    await bar.webContents
      .executeJavaScript('dive.send("stop")')
      .catch(() => {});
  process.exitCode = code;
  setTimeout(() => app.exit(code), 2000);
  if (code) app.exit(code);
  else app.quit();
}
function fail(error) {
  console.error(error.message);
  finish(1);
}
if (process.argv.includes("--fixture")) {
  process.on("disconnect", () => app.quit());
  fixture().catch(fail);
} else {
  setTimeout(() => fail(Error("Live test timed out")), 210000).unref();
  exercise().then(() => finish(0), fail);
}
