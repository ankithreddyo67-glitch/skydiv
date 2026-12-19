How to test a vibe-coded app for lost drafts
How to test a vibe-coded app for lost drafts | OpenDive
Try a broken Save button in your browser. Learn how to catch false success messages, lost replies and duplicate writes before shipping an AI-built app.

A green “Saved” badge can survive a failed request. A red timeout can hide a successful one. To test an app you built with AI, change a draft, save it once, then read the stored revision independently. Check the contents **and** the number of writes.

## Try the Save button

Pick a failure, press **Save draft** once and decide whether you would retry. Then check what the app actually stored. The experiment runs in this tab with sample data. Reloading clears everything.

<div class="draft-lab" id="draft-lab" hidden>
  <div class="lab-top"><strong>Draft lab</strong><span>Browser simulation</span></div>
  <div class="lab-panel">
    <label for="failure">What goes wrong?</label>
    <select id="failure"><option value="timeout">Reply lost after saving</option><option value="stale">Old “Saved” badge stays on screen</option><option value="ok">Nothing · normal save</option></select>
    <div class="lab-editor"><div><strong>Launch notes</strong><span id="badge">Unsaved</span></div><div>Ship the <s>blue</s> <mark>coral</mark> theme on Friday.</div></div>
    <div class="lab-actions"><button type="button" id="write-draft">Save draft</button><button type="button" id="read-draft">Check stored draft</button><button type="button" id="reset-draft">Reset</button></div>
    <div role="status" aria-live="polite" aria-atomic="true" id="draft-report"></div>
  </div>
</div>

| What the app says | What a fresh read finds | Next move |
| --- | --- | --- |
| Request timed out | Coral, revision 8, one write | Keep the draft. A second save could create a duplicate. |
| Saved | Blue, revision 7, zero writes | Flag the stale badge. Keep the edit available for recovery. |
| Saved | Coral, revision 8, one write | Pass this test. Now try the failure cases. |

Try the lost reply twice without resetting. The draft still looks correct, but the revision reaches 9. A test that checks only the text misses the duplicate. In a real app a second write might also trigger another email or webhook.

## Give your coding agent a better test

Copy this request into the assistant that built your app. Use a disposable project and a test database. Replace the sample values with two values your form actually accepts.

```text
Use a test account and a stubbed API. Create a saved draft with “blue”.
Edit it to “coral”. Click Save once. Run three separate cases.

1. Return success after storage accepts the change.
2. Reject the write while the old Saved badge is still visible.
3. Commit the change, then drop the response.

For each case, read the draft from storage in a fresh session.
Report the stored text, revision and number of committed writes.
Show the failing assertion before changing the implementation.
Do not retry a write just because the reply was lost.
```

For a web app, use a browser test for the UI and a test database or API for the independent read. If both assertions read from the same optimistic client cache, both can be wrong. If your app saves automatically, count the writes caused by the edit separately from those caused by the button.

## Check the desktop build too

A browser test can miss a desktop-specific failure. For example, an Electron window may show a new value while the operating system still directs the next keystroke elsewhere. To check a packaged build, open a disposable draft on a clean screen, connect a vision model in [OpenDive](../../download/) and try this request.

> Change blue to coral in the open draft. Save once. Tell me the exact confirmation you can see. If the result is unclear, stop before retrying.

OpenDive uses Cua Driver to act on the desktop. Inspect the stored draft independently afterwards. A screenshot can show what the app reported, while the actual write count needs a separate source. Cloud model charges or plan limits may apply.

## Turn the failure into a regression test

The [OpenDive Windows test](https://github.com/elreco/opendive/blob/v1.9.11/scripts/check-native-batch.js#L88-L118) deliberately checks for a confirmation that never appears. In that run the click still saved one draft. Keeping a counter in the test window makes this observable even when the expected label is missing.

[See the native test results](../verify-ai-actions/) or [connect your coding assistant over MCP](../desktop-mcp/).
