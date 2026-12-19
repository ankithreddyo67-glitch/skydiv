// Describe the current route. Never probe a device or enable sharing here.
function modelMode({
  provider,
  live,
  whisper,
  voice,
  driver,
  replies,
  reader,
  bound,
  known,
  mic,
  screenAccess,
}) {
  const local = ["ollama", "studio", "minicpm"].includes(provider);
  const readOnly = provider === "minicpm";
  const streamed = live || readOnly || provider === "api";
  const input = ["restricted", "settings"].includes(mic)
    ? "Microphone blocked"
    : voice === false
      ? whisper
        ? "Text only (local Whisper unavailable)"
        : "Text only"
      : whisper
        ? "Local Whisper transcript"
        : streamed
          ? "Streaming microphone"
          : voice === true
            ? "Audio clips"
            : "Audio support unknown";
  const screen = bound
    ? "Selected window only"
    : screenAccess === "restricted"
      ? "Screen blocked"
      : readOnly
        ? "Local screen every second"
        : live
          ? "Live screen (adaptive, up to 1 background image/s)"
          : known
            ? "Screen snapshots"
            : "Screen support unverified";
  const actions = readOnly
    ? "Read-only"
    : !driver
      ? "Cua unavailable"
      : local
        ? "Local action plans"
        : !known
          ? "Tool support unverified"
          : "Cua tools";
  const output = !replies
    ? "Speech off"
    : streamed && !readOnly
      ? "Live voice"
      : reader && reader !== "system"
        ? "Reader " + reader
        : "System voice";
  return [input, screen, actions, output].join(" · ");
}
if (typeof module !== "undefined") module.exports = { modelMode };
