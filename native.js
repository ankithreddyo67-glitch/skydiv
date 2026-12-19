// Bind once. No shell or helper process on the input path.
const ffi = require("koffi");
const {
  windowsKeyboard,
  windowsTyping,
  settleModifiers,
  waitForApprovalRelease,
  waitForEnterRelease,
} = require("./input-guard");

const mac = process.platform === "darwin";
function quartz() {
  const lib = ffi.load(
    "/System/Library/Frameworks/ApplicationServices.framework/ApplicationServices",
  );
  const idle = lib.func(
    "double CGEventSourceSecondsSinceLastEventType(int, uint32_t)",
  );
  const { frontProcess, focusApp } = require("./controls/front");
  const path = require("node:path");
  const root = path.dirname(__dirname);
  const packaged = path.basename(root) === "app.asar";
  const screenLibrary = path.join(
    packaged
      ? path.dirname(root)
      : path.join(root, "vendor", "darwin-" + process.arch),
    ...(packaged ? ["cua"] : []),
    "opendive-screen.dylib",
  );
  let captureScreen;
  if (
    Number(require("node:os").release().split(".")[0]) >= 23 &&
    require("node:fs").existsSync(screenLibrary)
  ) {
    captureScreen = require("./screen-capture").bindScreenCapture(
      ffi.load(screenLibrary),
    );
  }
  return {
    typing: () => idle(1, 10) < 0.032,
    active: frontProcess,
    focus: focusApp,
    ownFocus: () => frontProcess() === process.pid,
    captureScreen,
    requestScreenAccess: lib.func("bool CGRequestScreenCaptureAccess(void)"),
  };
}
function windows() {
  const lib = ffi.load("user32.dll");
  const active = lib.func("void *GetForegroundWindow()");
  const focus = lib.func("int SetForegroundWindow(void *)");
  const raise = lib.func(
    "int SetWindowPos(void *, intptr_t, int, int, int, int, unsigned int)",
  );
  const rect = lib.func("int GetWindowRect(void *, void *)");
  const point = ffi.struct({ x: "int32_t", y: "int32_t" });
  const owner = lib.func(
    "uint32_t GetWindowThreadProcessId(void *, _Out_ uint32_t *)",
  );
  const monitor = lib.func("void *MonitorFromWindow(void *, unsigned int)");
  const monitorAt = lib.func("MonitorFromPoint", "void *", [
    point,
    "unsigned int",
  ]);
  const windowAt = lib.func("WindowFromPoint", "void *", [point]);
  const ancestor = lib.func("void *GetAncestor(void *, unsigned int)");
  const held = windowsKeyboard(lib.func("int16_t GetAsyncKeyState(int)"));
  return {
    active,
    // Use the OS identity even when UI Automation has no editable field.
    // Windows places the primary display at the desktop origin.
    windowTarget(handle) {
      const pid = [0];
      if (!handle || !owner(handle, pid) || !pid[0]) return;
      const display = monitor(handle, 0);
      if (!display || display !== monitorAt({ x: 0, y: 0 }, 0)) return;
      return { pid: pid[0], window_id: Number(handle) };
    },
    focus,
    raiseReview(handle) {
      // HWND_TOPMOST, no move, resize, activation or owner reordering.
      return !!raise(handle, -1, 0, 0, 0, 0, 0x0013 | 0x0200);
    },
    reviewExposed(handle) {
      // Sample the action, preview and both buttons in native screen pixels.
      // Electron's isVisible() remains true behind other topmost windows.
      const bounds = Buffer.alloc(16);
      if (!rect(handle, bounds)) return false;
      const left = bounds.readInt32LE(0),
        top = bounds.readInt32LE(4);
      const width = bounds.readInt32LE(8) - left,
        height = bounds.readInt32LE(12) - top;
      if (width <= 0 || height <= 0) return false;
      return [
        [0.25, 0.22],
        [0.4, 0.52],
        [0.15, 0.88],
        [0.83, 0.88],
      ].every(([fx, fy]) => {
        const win = windowAt({
          x: left + Math.round(width * fx),
          y: top + Math.round(height * fy),
        });
        return win && ancestor(win, 2) === handle;
      });
    },
    beginInput: held.begin,
    typing: (waiting) => windowsTyping(held, waiting),
    settleModifiers: (options) => settleModifiers(held, options),
    mouseDown: () => [1, 2, 4, 5, 6].some((vk) => held(vk) < 0),
    enterHeld: () => held(13) < 0,
    waitForApprovalRelease: (options) => waitForApprovalRelease(held, options),
    waitForEnterRelease: (options) => waitForEnterRelease(held, options),
  };
}
module.exports = mac ? quartz() : windows();
