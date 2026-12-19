const compact = { width: 472, height: 84 };

// Keep the bar's top center as its anchor. A panel that grows near a
// display edge may have to shift, but closing it should undo that shift.
// Dragging either size establishes a new anchor on the current display.
class BarBounds {
  fit(
    screen,
    current,
    height = current.height,
    settings = false,
    folded = false,
  ) {
    const { bounds, workArea } = screen.getDisplayMatching(current);
    // Electron can return a display even when the bar's screen is gone.
    if (
      current.x + current.width <= bounds.x ||
      current.y + current.height <= bounds.y ||
      current.x >= bounds.x + bounds.width ||
      current.y >= bounds.y + bounds.height
    )
      return this.place(
        screen.getPrimaryDisplay().workArea,
        null,
        height,
        settings,
        folded,
      );
    return this.place(workArea, current, height, settings, folded);
  }

  place(area, current, height, settings = false, folded = false) {
    const width = Math.min(
      area.width,
      settings ? 544 : folded ? 306 : compact.width,
    );
    height = Math.min(
      area.height,
      720,
      Math.max(folded && !settings ? 72 : compact.height, Math.ceil(height)),
    );
    if (!current) {
      this.center = area.x + area.width / 2;
      this.top = area.y + 12;
    } else if (current.x !== this.last?.x || current.y !== this.last?.y) {
      this.center = current.x + current.width / 2;
      this.top = current.y;
    }
    const x = Math.max(
      area.x,
      Math.min(
        Math.round(this.center - width / 2),
        area.x + area.width - width,
      ),
    );
    const y = Math.max(
      area.y,
      Math.min(this.top, area.y + area.height - height),
    );
    this.last = { x, y, width, height };
    return this.last;
  }
}
// Use the bar's current monitor, independently of the display being shared.
// Keep both the Stop control and approval buttons on screen when possible.
function reviewBounds(area, bar) {
  const width = Math.min(398, area.width);
  const height = Math.min(300, area.height);
  const right = area.x + area.width - width;
  const bottom = area.y + area.height - height;
  const center = bar ? bar.x + bar.width / 2 : area.x + area.width / 2;
  let x = Math.round(center - width / 2);
  let y = Math.round(area.y + (area.height - height) / 2);
  if (bar) {
    const below = bar.y + bar.height + 4;
    const above = bar.y - height - 4;
    if (below <= bottom) y = below;
    else if (above >= area.y) y = above;
    else if (bar.x + bar.width + 4 <= right) x = bar.x + bar.width + 4;
    else if (bar.x - width - 4 >= area.x) x = bar.x - width - 4;
    else y = below;
  }
  return {
    x: Math.max(area.x, Math.min(x, right)),
    y: Math.max(area.y, Math.min(y, bottom)),
    width,
    height,
  };
}
const onlyRoom = (metrics) =>
  !!metrics?.length && metrics.every((metric) => metric === "workArea");
module.exports = { compact, BarBounds, reviewBounds, onlyRoom };
