const ffi = require("koffi");

function bindScreenCapture(bridge) {
  const capture = bridge.func(
    "int opendive_capture_display(uint32_t, uint32_t, _Out_ void **, _Out_ size_t *, char *, size_t)",
  );
  const free = bridge.func("void opendive_free_screen_image(void *)");
  return (displayId, maxEdge) =>
    new Promise((resolve, reject) => {
      const bytes = [null];
      const length = [0];
      const message = Buffer.alloc(512);
      capture.async(
        displayId,
        maxEdge,
        bytes,
        length,
        message,
        message.length,
        (error, status) => {
          try {
            if (error) throw error;
            if (status !== 0 || !bytes[0] || !length[0])
              throw Error(
                message.toString("utf8").split("\0", 1)[0] ||
                  "Screen capture failed.",
              );
            // Electron disallows ArrayBuffers backed by native memory.
            // Decode into JS-owned bytes before releasing the C allocation.
            resolve(
              Buffer.from(ffi.decode(bytes[0], "uint8_t", Number(length[0]))),
            );
          } catch (failure) {
            reject(failure);
          } finally {
            if (bytes[0]) free(bytes[0]);
          }
        },
      );
    });
}

module.exports = { bindScreenCapture };
