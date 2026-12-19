# Desktop agent benchmarks · data and reproduction

[Read the experiment](../inside-opendive/README.md) · [Compare screenshot sizes](#smaller-screenshots) · [Measure your setup](../latency.md)

Keep the original input pixels when comparing model predictions. The current [interface examples](../../README.md#inside-opendive) use a different bar and layout.

> **Historical results.** These recordings and timings predate OpenDive 1.0. In standard mode, [Cua Driver](../cua-driver.md) now handles app launches and mouse and keyboard input. Use these results as a reference for the earlier setup.

The [original test inputs](../../test/fixtures/pointing/) preserve the exact pixels shown to the models. The [interactive article](https://elreco.github.io/opendive/inside-opendive/#try-title) plots the saved results on OpenDive illustrations with the same dimensions and target positions. These illustrations are never sent to the models. [Credits](../../README.md#credits).

[Methods and limits](../latency.md) · [Scoring code](../../scripts/results.js) · [Current interface](../../README.md#inside-opendive) · [Local setup](../local.md)

Run `npm run results` from the project root. No API calls or model downloads. Each JSONL file has one JSON object per line. Times are milliseconds. In the pointing files, `point` is in 0–1000 coordinates and `box` is in original PNG pixels. The original `hit` flags use the first version of the test, which misplaced the checkbox. The scorer applies the [corrected reference rectangle](../latency.md#pointing-at-controls) without changing the logs. An unanswered question counts as a miss.

- [Voice scroll with ChatGPT connected](scroll-chatgpt.jsonl) and [local Whisper alone](scroll-local.jsonl) record the first changed pixels in an offscreen Electron window. Each file has one setup row, a warm-up and ten alternating scrolls. [How to reproduce the test](../fast-voice.md#run-the-test).
- [Gemini Live](gemini.jsonl) transcribes the eight setup and first-action measurements from the [original table](../latency.md#raw-timings).
- [Local overlay](overlay.jsonl) records all 20 warm submissions in order.
- Whisper [first pass](whisper.jsonl) and [repeat](whisper-repeat.jsonl) include one first request before each set of five warm requests.
- MiniCPM [initial](minicpm-start.jsonl), [warm](minicpm-warm.jsonl), [Memory Saver](minicpm-saver.jsonl) and [repeat](minicpm-saver-repeat.jsonl) share the same changing-circle test. Memory figures are KiB.
- Original PNGs with [Qwen3-VL 2B](qwen3-vl-2b.jsonl), [4B](qwen3-vl-4b.jsonl), [8B](qwen3-vl-8b.jsonl), [Gemma 3 4B](gemma3-4b.jsonl) and [Studio Qwen4](studio-qwen4.jsonl). The [earlier 4B run](qwen3-vl-4b-repeat.jsonl) illustrates run-to-run variation.

## Smaller screenshots

I tried resizing each image and saving it as a JPEG at quality 78. Each run made seven separate requests. The tests ran at different times on a working Mac. These results don’t isolate the cost of resizing.

| Model | Long edge | Median | Corrected hits |
| --- | ---: | ---: | ---: |
| [Qwen3-VL 2B](qwen-2b-480.jsonl) | 480 | 1,919 ms | 6/7 |
| [Qwen3-VL 2B](qwen-2b-640.jsonl) | 640 | 2,023 ms | 7/7 |
| [Qwen3-VL 4B](qwen-4b-480.jsonl) | 480 | 3,130 ms | 7/7 |
| [Qwen3-VL 4B](qwen-4b-640.jsonl) | 640 | 2,867 ms | 7/7 |
| [Qwen4 35B-A3B, 10 GB Memory Saver](studio-qwen4-saver.jsonl) | 640 | 16,149 ms | 7/7 |

The 2B model at 480 pixels didn’t give a usable point for **Skip for now**. I included that attempt in both the timing and the score. A separate fully loaded Studio run lost its connection during warm-up, before any valid point. It has no timing in the table.
