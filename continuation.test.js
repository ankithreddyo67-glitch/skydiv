const { test } = require("node:test");
const assert = require("node:assert/strict");
const { Continuation, checkpoint, prompt } = require("../app/continuation");
const { Recovery } = require("../app/tasks");
const scope = { pid: 234, window_id: 57 };
const task = {
  provider: "chatgpt",
  steps: [
    { action: "click", state: "Sent", text: "private", x: 953 },
    { action: "type", state: "Skipped" },
  ],
  remaining: ["type"],
};
const goal = "Complete my draft";
test("Continue passes only the goal and execution evidence to a new turn and preserves duplicate protection", () => {
  const messages = [];
  const ticket = new Continuation((id) => messages.push(id));
  const recovery = new Recovery();
  const click = { action: "click", x: 953, y: 110 };
  recovery.protect([click]);
  ticket.offer(checkpoint(task, goal, "chatgpt", scope, recovery));
  assert.deepEqual(messages, [1]);
  const next = ticket.take(1, true, "chatgpt", scope);
  assert.deepEqual(messages, [1, null]);
  assert.equal(ticket.take(1, true, "chatgpt", scope), undefined);
  assert.throws(() => next.recovery.assertFresh(click));
  const request = prompt(next);
  assert.match(request, /Complete my draft/);
  assert.match(request, /click Sent/);
  assert.match(request, /Not executed in the previous plan: type/);
  assert.doesNotMatch(request, /private|953|234/);
});
test("no continuation after denial, simulation, cancellation, stale click, provider or window changes", () => {
  for (const change of [
    { denied: true },
    { simulation: true },
    { provider: "local" },
    { provider: "mcp" },
  ])
    assert.equal(
      checkpoint(
        { ...task, ...change },
        goal,
        change.provider || "chatgpt",
        scope,
      ),
      undefined,
    );
  assert.equal(checkpoint(task, "", "chatgpt", scope), undefined);
  const c = new Continuation(() => {});
  const previous = checkpoint(task, goal, "chatgpt", scope);
  let id = 0;
  for (const args of [
    [false, "chatgpt", scope],
    [true, "gemini", scope],
    [true, "chatgpt", { ...scope }],
  ]) {
    c.offer(previous);
    assert.equal(c.take(++id, ...args), undefined);
    assert.equal(c.take(id, true, "chatgpt", scope), undefined);
  }
  c.offer(previous);
  c.clear();
  assert.equal(c.take(++id, true, "chatgpt", scope), undefined);
  c.offer(previous);
  c.offer(previous);
  assert.equal(c.take(++id, true, "chatgpt", scope), undefined);
  assert.equal(c.take(++id, true, "chatgpt", scope).goal, goal);
});
test("a suspended app cannot revive a ticket past its deadline", (t) => {
  const c = new Continuation(() => {});
  c.offer(checkpoint(task, goal, "chatgpt", scope));
  const later = Date.now() + 120001;
  t.mock.method(Date, "now", () => later);
  assert.equal(c.take(1, true, "chatgpt", scope), undefined);
});
