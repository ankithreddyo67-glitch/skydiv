Should an AI agent retry a failed click?
How to verify AI desktop actions before retrying | OpenDive
A Windows test saved a draft once even when the expected confirmation failed. See the Cua Driver test, its assertions and a rule for safer retries.

If a desktop agent reports a failed check after a click, read the current state before retrying. The application may already have processed the click. An automatic retry can submit the same action twice.

## One button, two outcomes

OpenDive runs a small Electron window in Windows CI. It has a text field, a **Save draft** button and a counter that increases when the button handles a click. A successful click also changes a label from “Unsaved” to “Saved 84”.

The test starts with a fresh window state for each case. It asks Cua Driver to click the same named button in the background. The only difference in the check is the text it expects to find after the click.

| Expected text | Text in the window | Save count | Check |
| --- | --- | --- | --- |
| Saved 84 | Saved 84 | 1 | Pass |
| Missing confirmation | Saved 84 | 1 | Fail |

The second failure is intentional. Both runs delivered the input. The second check waited for text that the fixture could never display. The independent counter makes the difference visible.

[Read the exact test](https://github.com/elreco/opendive/blob/v1.9.11/scripts/check-native-batch.js#L88-L118) · [Inspect the Windows CI run](https://github.com/elreco/opendive/actions/runs/50542557267)

## What does the test actually prove?

This is a native delivery test in one controlled Windows window. It uses no language model, network storage or real account. The counter proves that the handler ran once. In production the next question is whether the write reached durable storage. A server receipt or an independent read of the saved record can answer that.

Try the [interactive Save button](../vibe-coding/#draft-lab) to reproduce a related failure in the browser. Lose the response, click twice and check how many writes the simulated store received.

## Which failures are safe to retry?

- **No input was sent.** Read the new view and locate the intended control again. Discard coordinates from the old view.
- **Input may have been sent.** Check the target app, including the record identifier and current revision. Stop if the effect is still uncertain.
- **The requested change is visible.** Continue with the remaining work. For a payment or message, verify the destination and receipt before considering another submission.

For operations you own, give each logical write a stable request ID. Store it with the result on the server. A retry with that ID can return the existing receipt. A desktop agent driving a third-party app may have no access to this mechanism.

## How OpenDive handles unfinished work

In OpenDive 1.9.11, **Continue** can appear after an incomplete model request when the original instruction is known. It gives the same provider the goal and a summary of earlier actions, then asks it to check the current view. The option expires after two minutes. It cannot restore a denied approval, and a model can still misinterpret what it sees.

For a reproducible report, include the OS, model, action, expected change and observed result. Replace private data with sample values. [Report an issue](https://github.com/elreco/opendive/issues/new/choose) or [connect your own MCP client](../desktop-mcp/).
