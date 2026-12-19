// Bind capture to Electron's display identity. An unnamed source is
// unambiguous only if there is a single screen and a single source.
function primarySource(sources, displays, id) {
  if (!displays.length) return null;
  if (sources.length === 1 && !sources[0].display_id && displays.length === 1)
    return sources[0];
  if (
    id == null ||
    id === -1 ||
    id === -10 ||
    displays.filter((d) => d.id === id).length !== 1
  )
    return null;
  const matches = sources.filter((s) => s.display_id === String(id));
  return matches.length === 1 ? matches[0] : null;
}

// Finding the screens can take a second. Speaking or asking for something else
// in that time must not withdraw the share. Stop or display changes do.
function createShare(find) {
  let session = 0;
  return {
    end: () => session++,
    async answer(callback) {
      const mine = session;
      let video = null;
      try {
        const found = await find();
        if (mine === session) video = found;
      } catch {}
      // Electron accepts one answer and throws if the window is gone.
      try {
        callback(video ? { video } : {});
      } catch {}
    },
  };
}

module.exports = { createShare, primarySource };
