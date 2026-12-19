# How the OpenDive demos are made

| [Expense report](https://elreco.github.io/opendive/#demo) | [Music player](https://elreco.github.io/opendive/#mix) |
| --- | --- |
| [![Order review](../../docs/demo/orders-preview.jpg)](https://elreco.github.io/opendive/#demo) | [![Playback controls](../../docs/demo/mix-preview.jpg)](https://elreco.github.io/opendive/#mix) |

The renderer uses the desktop bar markup and styles, with scripted state changes. Audio samples drive the listening meter. The review scene uses the app’s approval page. When changing the bar, render both movies and check the expanded bar, compact controls, captions and review frame.

These clips illustrate a workflow. In standard mode the app uses [Cua Driver](../../docs/cua-driver.md) for mouse and keyboard input. The animation scripts do not control the desktop.

The Amazon clip follows one voice request across a fictional order history, a spreadsheet and a mail draft. The camera and headphones count toward the reimbursement. The cancelled book does not. The screen changes, confirmations and replies are scripted. No order was placed, no mail was sent and no account was accessed. The second clip drives a fictional record player using the keys returned by OpenDive’s English command parser.

The timings are illustrative. Both videos use original graphics and music. [Kokoro](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX) generates the speaker’s English commands locally with the `af_heart` voice. OpenDive’s responses appear as text. The model and voice are only needed for rendering.

## Rebuild

Install the project dependencies and FFmpeg with libx264 support. Choose a dedicated temporary directory, then run these commands from the repository root in PowerShell. The first run downloads the model. The isolated demo dependency stays outside the desktop package.

```powershell
$tools = Join-Path $env:TEMP "opendive-voice-tools"
$env:ONNXRUNTIME_NODE_INSTALL = "skip"
npm install --prefix $tools kokoro-js@1.2.1
$env:NODE_PATH = Join-Path $tools "node_modules"
node demo/showcase/voice.cjs
node scripts/start.js demo/showcase/render.cjs
node demo/showcase/finish.cjs
npm run demo-previews
```

The renderer writes silent video and stills to the temporary directory. The finishing script adds the speech and score, then exports the MP4s, clean video frames and sped-up README loop to `docs/demo`. Update the matching WebVTT tracks when changing cue times.
