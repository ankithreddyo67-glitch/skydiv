const { fork } = require("node:child_process");

function macAdapter(start = fork) {
  let worker;
  function close() {
    const old = worker;
    if (!old) return;
    worker = null;
    if (old.connected) old.disconnect();
    // A native AX call can be blocked even after cancellation. End only this
    // helper if it cannot exit promptly, and never block the Electron process.
    const timeout = setTimeout(() => {
      if (old.exitCode === null && old.signalCode === null) old.kill("SIGKILL");
    }, 500);
    timeout.unref();
    old.once("exit", () => clearTimeout(timeout));
  }
  function invoke(method, { signal, check, ...target }) {
    if (signal.aborted || (!worker && method !== "snapshot")) return null;
    if (!worker) {
      // System-wide AX hit testing can reach our own AppKit windows. A thread
      // inside Electron can crash if AppKit handles that request off-main.
      // Keep AX calls and retained identities in an isolated process instead.
      worker = start(require.resolve("./worker"), [], {
        env: { ELECTRON_RUN_AS_NODE: "1" },
        execArgv: [],
        stdio: ["ignore", "ignore", "ignore", "ipc"],
      });
      const created = worker;
      const reset = () => {
        if (created === worker) worker = null;
      };
      worker.on("error", reset).once("exit", reset);
    }
    const current = worker;
    return new Promise((resolve) => {
      let settled = false;
      const finish = (value) => {
        if (settled) return;
        settled = true;
        current
          .off("message", received)
          .off("error", abort)
          .off("exit", abort)
          .off("disconnect", abort);
        signal.removeEventListener("abort", abort);
        resolve(value);
      };
      const received = ({ result }) => finish(result);
      const abort = () => {
        if (settled) return;
        if (current === worker) close();
        finish(null);
      };
      signal.addEventListener("abort", abort, { once: true });
      current
        .once("message", received)
        .once("error", abort)
        .once("exit", abort)
        .once("disconnect", abort);
      current.send({ method, target }, (error) => {
        if (error) abort();
      });
    });
  }
  return {
    close,
    snapshot: (options) => invoke("snapshot", options),
    matches: (options) => invoke("matches", options),
  };
}

// Exactly one operation can access the active snapshot. A timeout invalidates
// subsequent targeting. Never replay input if the outcome is uncertain.
class Access {
  constructor(adapter, limit) {
    this.adapter = adapter;
    this.limit = limit;
  }
  close() {
    this.pending?.abort();
    this.adapter?.close?.();
  }
  async run(method, target = {}) {
    if (!this.adapter || (this.pending && method !== "snapshot")) return null;
    this.pending?.abort();
    const controller = (this.pending = new AbortController());
    const { signal } = controller;
    const timer = setTimeout(
      () => controller.abort(),
      this.limit ?? (method === "snapshot" ? 310 : 520),
    );
    try {
      const result = await this.adapter[method]({ ...target, signal });
      return signal.aborted ? null : result;
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
      if (this.pending === controller) this.pending = null;
    }
  }
}

function platformAccess() {
  switch (process.platform) {
    case "darwin":
      return new Access(macAdapter());
    case "win32":
      return new Access(require("./windows"), 3150);
    case "linux":
      return new Access(require("./linux"), 900);
    default:
      return new Access(null);
  }
}
module.exports = { Access, platformAccess, macAdapter };
