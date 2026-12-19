Give your coding assistant a desktop test with MCP
Desktop MCP server for coding agents on Windows, Mac and Linux
Connect a coding assistant to OpenDive over stdio. Request a screenshot, approve a single action and verify the result in your desktop build.

OpenDive is an open-source desktop MCP server for Windows, macOS and Linux. It lets an MCP client request a screenshot and a reviewed action through Cua Driver. The server runs locally over standard input and output. Your client can still send the approved screenshot to its model.

## When should you use desktop MCP?

Use it when the question depends on a visible desktop window. For example, after exporting a file from a web app, does the installed viewer show the right page? For pure browser checks, a browser test can inspect elements and make repeatable assertions more directly. For a database write, check storage separately.

## Configure a local client

You need a graphical desktop session, Node.js 24 and a client that can launch an MCP server over stdio and read image results. Quit OpenDive, including its tray process. In a terminal, prepare a source checkout.

```sh
git clone https://github.com/elreco/opendive.git
cd opendive
npm ci
npm run driver
npm run test:mcp
```

The test checks the handshake, available tools and refusal after Stop in an isolated profile. It does not take a desktop screenshot. If your client accepts an `mcpServers` object, add this entry to its existing configuration. Replace the example path with the absolute path on your machine.

```json
{
  "mcpServers": {
    "opendive": {
      "command": "node",
      "args": ["D:/projects/opendive/bin/opendive.cjs", "mcp"]
    }
  }
}
```

On macOS or Linux the first argument might be `/Users/alex/projects/opendive/bin/opendive.cjs` or `/home/alex/projects/opendive/bin/opendive.cjs`. For packaged apps, check the [launcher paths](https://github.com/elreco/opendive/blob/main/docs/mcp.md). The restricted scrolling-only Wayland mode cannot run desktop actions.

## Try one action in a disposable window

Close sensitive windows and hide notifications first. The approved image covers the **entire primary display**. Open the [draft lab](../vibe-coding/#draft-lab) on that display, scroll until the buttons are visible, and leave the default failure selected. Give your client this task.

> Check session_status. Observe the primary screen. If you see Draft lab and a button named Save draft, click that button once. Observe again and tell me the exact message. Stop without clicking Save again.

Review each request locally. You should see a timeout in the simulation. Click **Check stored draft** yourself. If the stored revision is 8 and there was one write, the click took effect. If the assistant could not see the button, enlarge the window and request a new observation.

## What each tool can do

| MCP tool | What to expect |
| --- | --- |
| `session_status` | Read the paused state, pending request status and recent MCP activity. |
| `desktop_observe` | Approve a JPEG, the foreground app name when available and a single-use ID. |
| `desktop_act` | Review one click, text entry, scroll or installed app launch tied to the latest observation. |
| `stop` | Cancel pending work and clear the observation. |
| `resume` | Ask for local permission to continue. Observe again before acting. |

The ID expires after 30 seconds. A new observation invalidates its predecessor. Click coordinates use a 0–1000 scale across the primary display. The client should compute them from the current image. This interface exposes neither arbitrary scripts nor a generic filesystem tool. Desktop actions can still affect your files, so only approve steps you understand.

## Why did the action stop?

If the terminal looks idle, check whether the client started the stdio process and finished initialization. If the session is paused, request `resume` locally and get a new image. If an action’s outcome is unclear, [verify the result before a retry](../verify-ai-actions/).

Read the [MCP implementation](https://github.com/elreco/opendive/blob/v1.9.11/app/mcp-server.js) and [desktop permission guide](../desktop-control/) to see the boundaries before connecting a new client.
