const test = require("node:test");
const assert = require("node:assert/strict");
const { compact, BarBounds, reviewBounds } = require("../app/bar-bounds");

const area = { x: -1440, y: 30, width: 1440, height: 850 };

test("the command bar is compact, settings expand around the same center", () => {
  const bar = new BarBounds();
  const initial = bar.place(area, null, 0);
  assert.deepEqual(initial, { x: -956, y: 42, width: 472, height: 84 });
  const settings = bar.place(area, initial, 622, true);
  assert.deepEqual(settings, { x: -992, y: 42, width: 544, height: 622 });
  assert.deepEqual(bar.place(area, settings, 61.5), initial);
});

test("a reply or settings near a display edge never loses the dragged position", () => {
  const bar = new BarBounds();
  const dragged = { x: -472, y: 796, ...compact };
  const answer = bar.place(area, dragged, 211);
  assert.equal(answer.y, 669);
  const settings = bar.place(area, answer, 622, true);
  assert.deepEqual(settings, { x: -544, y: 258, width: 544, height: 622 });
  assert.deepEqual(bar.place(area, settings, compact.height), dragged);
});

test("dragging Settings to another screen updates the anchor", () => {
  const bar = new BarBounds();
  const settings = bar.place(area, null, 590, true);
  const other = { x: 0, y: -900, width: 1600, height: 900 };
  const moved = { ...settings, x: 300, y: -777 };
  assert.deepEqual(bar.place(other, moved, 62), {
    x: 336,
    y: -777,
    ...compact,
  });
});

test("clamp to usable space on a small display", () => {
  const small = { x: 0, y: 22, width: 350, height: 514 };
  assert.deepEqual(new BarBounds().place(small, null, 800, true), small);
});

const primary = {
  bounds: { x: 0, y: 0, width: 1920, height: 1080 },
  workArea: { x: 0, y: 0, width: 1920, height: 1040 },
};
const secondary = {
  bounds: { x: -1440, y: 0, width: 1440, height: 880 },
  workArea: area,
};

test("a change on the primary display leaves the bar on the other screen", () => {
  const bar = new BarBounds();
  bar.place(primary.workArea, null, compact.height);
  const dragged = { x: -880, y: 350, ...compact };
  const screen = {
    getPrimaryDisplay: () => primary,
    getDisplayMatching: (bounds) => {
      assert.deepEqual(bounds, dragged);
      return secondary;
    },
  };
  assert.deepEqual(bar.fit(screen, dragged), dragged);
});

test("a smaller work area shifts Settings without forgetting the compact position", () => {
  const bar = new BarBounds();
  const dragged = { x: -472, y: 700, ...compact };
  const settings = bar.place(area, dragged, 622, true);
  const screen = {
    getDisplayMatching: () => ({
      ...secondary,
      workArea: { ...area, height: 800 },
    }),
  };
  const moved = bar.fit(screen, settings, settings.height, true);
  assert.deepEqual(moved, { ...settings, y: 208 });
  assert.deepEqual(bar.fit(screen, moved, compact.height), dragged);
});

test("a disconnected display resets the bar to the primary only when fully offscreen", () => {
  const bar = new BarBounds();
  const screen = {
    getPrimaryDisplay: () => primary,
    getDisplayMatching: () => primary,
  };
  assert.deepEqual(bar.fit(screen, { x: -100, y: 400, ...compact }), {
    x: 0,
    y: 400,
    ...compact,
  });
  assert.deepEqual(bar.fit(screen, { x: -472, y: 400, ...compact }), {
    x: 724,
    y: 12,
    ...compact,
  });
});

test("approval follows the bar on a secondary display, including above the taskbar", () => {
  const secondary = { x: 983, y: 1080, width: 1536, height: 816 };
  const top = { x: 1200, y: 1090, width: 432, height: 123 };
  const bottom = { ...top, y: 1773 };
  assert.deepEqual(reviewBounds(secondary, top), {
    x: 1217,
    y: 1217,
    width: 398,
    height: 300,
  });
  assert.equal(reviewBounds(secondary, bottom).y, 1469);
  assert.equal(reviewBounds(area, { ...top, x: -1500, y: 40 }).x, -1440);
  assert.equal(reviewBounds(area, { ...top, x: -290, y: 40 }).x, -398);
});

test("approval fits a small work area beside the bar or centered without it", () => {
  const small = { x: 0, y: 0, width: 950, height: 460 };
  const bar = { ...compact, x: 10, y: 200 };
  assert.equal(reviewBounds(small, bar).x, bar.x + compact.width + 4);
  assert.equal(reviewBounds(small, { ...bar, x: 500 }).x, 98);
  assert.deepEqual(reviewBounds(small, null), {
    x: 276,
    y: 80,
    width: 398,
    height: 300,
  });
});

test("a taskbar resize alone preserves display coordinates", () => {
  const { onlyRoom } = require("../app/bar-bounds");
  assert.equal(onlyRoom(["workArea"]), true);
  for (const metrics of [
    [],
    undefined,
    ["bounds", "workArea"],
    ["scaleFactor"],
    ["rotation"],
  ])
    assert.equal(onlyRoom(metrics), false);
});
