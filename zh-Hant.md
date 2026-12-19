[← 語言列表](README.md) · 繁體中文 · [English](../../README.md)

# OpenDive — OpenAI Skydive 的最佳開源替代方案

<p align="center">
  <a href="https://elreco.github.io/opendive/"><img src="../banner.png" width="600" alt="OpenDive"></a>
</p>

**OpenDive 是適用於 macOS、Windows 和 Linux 的免費 AI 桌面助理。** 用語音或文字下指令，就能讓它開啟應用程式、點選按鈕，並在不同視窗輸入文字。你可以透過 Codex 使用 [ChatGPT](#connections)，或選擇 [Gemini Live](#connections)。搭配 [Ollama](#local) 和 [Whisper](#local) 就能離線使用。

**[下載](#download)** · [Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo) · [快速入門](#quick-start) · [OpenDive 與 OpenAI Skydive 比較](#compare)

<p align="center">
  <a href="https://elreco.github.io/opendive/#demo"><img src="../demo/opendive.gif" width="640" alt="Amazon · OpenDive · 28 s"></a>
</p>

[▶ Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo)  ·  [♫ OpenDive Sessions · 16 s](https://elreco.github.io/opendive/#mix)

[選擇連線與模型](#connections) · [在本機執行](#local) · [反應速度](#latency) · [使用費用](#costs) · [從原始碼建置](#build-from-source)

<a id="download"></a>

## 下載

[↓ OpenDive · Windows / macOS / Linux](https://elreco.github.io/opendive/download/) · [GitHub · ZIP](https://github.com/elreco/opendive/archive/refs/heads/main.zip) · [從原始碼建置](#build-from-source) · [Linux / Omarchy](../linux.md)

**Windows** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

從 **Settings → Preferences → Check for Updates** 或系統匣檢查更新。需要時可開啟 **Check GitHub daily for updates**。Mac 和 Linux AppImage 可在應用程式內安裝更新，`tar.gz` 須手動更新。

在標準模式下，無論是本機指令還是 AI 建議的操作，都只由 [Cua Driver](../cua-driver.md) 啟動應用程式並控制滑鼠與鍵盤。

[X11](../linux.md) · [Omarchy / Hyprland](../linux.md#3-set-up-shortcuts-on-omarchy) · [niri / Sway](../linux.md#niri-and-sway)

[GNOME / Wayland · 從原始碼建置](../linux.md#gnome-on-wayland)

## OpenDive · ▶

| [**Amazon · OpenDive · 28 s**](https://elreco.github.io/opendive/#demo) · [MP4](https://elreco.github.io/opendive/demo/orders.mp4) | [**OpenDive Sessions · 16 s**](https://elreco.github.io/opendive/#mix) · [MP4](https://elreco.github.io/opendive/demo/mix.mp4) |
| --- | --- |
| [![Amazon · OpenDive](../demo/orders-preview.jpg)](https://elreco.github.io/opendive/#demo) | [![OpenDive Sessions](../demo/mix-preview.jpg)](https://elreco.github.io/opendive/#mix) |

<a id="quick-start"></a>

## 快速入門

無須帳號即可試用。選擇 **Skip for now**，輸入 `label 你好`，按下 <kbd>Enter</kbd>，螢幕上就會短暫出現標籤。輸入 `open downloads` 即可開啟下載資料夾。

1. 若要使用語音或詢問螢幕內容，請開啟設定精靈中的 **Connection**。有 Google AI Studio 金鑰時，預設是 **Gemini 4 Live**。OpenDive 也能偵測已設定的服務或在 Codex 中登入的 ChatGPT，兩者皆未設定時會優先提供 Gemini 4 Live。語音需選有 **Voice** 或 **Live audio + video** 標記的模型。
2. 選擇 **Continue → Check all permissions**。Mac 需允許 **Accessibility** 和 **Screen Recording**，並依提示重新開啟應用程式。Windows 無法控制以提升權限執行的視窗。Linux 會檢查桌面工具；使用語音需允許 **Microphone**。
3. 選擇 **Start listening** 或 **Use text only**，文字模型選 **Save changes**。輸入欄下顯示供應商與模型，可在 **Settings → Connection** 更改。按 <kbd>Ctrl</kbd> + <kbd>Space</kbd>，或在系統匣選 **Show OpenDive**。處理作業時指令列會讓出畫面。快速鍵衝突時請查看 **Preferences**。

在 Mac 上選擇 **Settings → Permissions → Microphone → Allow**。如果先前拒絕存取，請在 macOS 的 **Privacy & Security → Microphone** 開啟 OpenDive 的權限，完整結束應用程式後重新開啟。

> [!IMPORTANT]
> 使用指令列或系統匣的 **Stop** 結束工作階段。若支援全域快速鍵，按 <kbd>Esc</kbd> 停止工作，一秒內再按一次可隱藏指令列。Hyprland 可為 `opendive --stop` 設定 <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd>。**Gemini Live 與 MiniCPM Live 在安靜時也持續共享麥克風與主螢幕。** MiniCPM 在本機處理。啟用 **Listen automatically on launch** 時，一開啟應用程式就開始共享。請關閉包含私人資料的視窗、留意每個動作。已發出的點按或按鍵無法用停止功能復原。

[OpenDive · Security](../../SECURITY.md)

### 使用繁體中文

在 **Settings → Connection → Language** 選 **Automatic** 可自動切換，也能選繁體中文用於短語音指令與回覆。輸入 `向下捲動` · `向上捲動` · `打開計算機` · `打開瀏覽器` 可直接在本機執行。較複雜的要求及語音支援依模型而異。

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## 介面截圖

截圖使用 macOS 與範例資料。不同作業系統的權限檢查方式有所差異。可在 **Preferences** 調整快速鍵、滑鼠速度及自訂指令。

| 快速入門 | **Settings → Connection** |
| --- | --- |
| ![OpenDive](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |
| ![Change request](../screenshots/steer.png) | ![Simulate actions](../screenshots/simulation.png) |

[Session activity](../screenshots/activity.png) · [OpenDive 1.9.11](https://github.com/elreco/opendive/releases/tag/v1.9.11) · [Microsoft Store](https://apps.microsoft.com/detail/9PC95D0GF9H9)

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="compare"></a>

## OpenDive 與 OpenAI Skydive 比較

| | OpenDive | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| 下載 | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| 選擇連線與模型 | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [使用費用](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**一定要用 ChatGPT 嗎？** 不用。內建指令不需要帳號。雲端服務可能會另外收費。

**離線時也能用語音操作嗎？** 可以。先下載能理解圖片的模型和多語言版 Whisper，在自己的電腦上執行兩者，並關閉 Ollama 的雲端功能。 [在本機執行](#local)

**可以請 OpenDive 做什麼？** 「指出麥克風靜音按鈕在哪裡。」

[OpenDive vs. OpenAI Skydive (English)](../../README.md#opendive-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## 選擇連線與模型

| **Settings → Connection** | 選擇連線與模型 | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | 在 Codex 登入 ChatGPT。停頓後會傳送語音片段與螢幕畫面。語音需選 **Voice** 模型。 | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | 串流傳送音訊與畫面更新，預設 `gemini-4-live`。回覆顯示於指令列，純文字模式則依需要傳送畫面。 | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | 預設 `gpt-realtime-2.1`，短指令也可試試 mini。開口時傳送一張截圖，停頓時若畫面有變，再傳送一張。費用與 ChatGPT 分開計算。 | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | 傳送文字及必要的螢幕畫面。預設為單價較高的 `google/gemini-4-neon-fast`，可選擇支援影像與工具呼叫的模型或自訂 `provider/model`。Whisper 在本機轉錄語音，Vercel 和模型供應商會收到轉錄文字及畫面。 | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | 有提供時預設使用 `google/gemini-4-neon`。請選支援影像與工具呼叫的模型。語音要有 **Voice** 標記。 | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| [OpenAI-compatible API](../screenshots/custom.png) | 連接自己的 Chat Completions 伺服器。請選擇支援影像輸入與工具呼叫的模型。 | [伺服器會收到哪些資料](../../SECURITY.md#custom-gateways) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

以 **Sign in** 或 `codex login` 登入 ChatGPT。OpenDive 讓 Codex 保持就緒。某些模型的 **Fast** 或 **Ultrafast** 可將判定指令結束的停頓從 360 ms 縮為 260 ms，也可能增加額度用量。常在句中停頓時可用 **Use Codex settings**。連線失敗時不會改用付費 API。可在設定貼金鑰，或在啟動前設定 `GEMINI_API_KEY`、`OPENROUTER_API_KEY`、`AI_GATEWAY_API_KEY`、`OPENAI_API_KEY`。OpenRouter 的兩種連線共用一把金鑰。切換供應商會關閉自動聆聽。

**自訂模型伺服器。** 在 **Settings → Connection** 選擇 **OpenAI-compatible API**（相容於 OpenAI 的 API）。在 **Base URL** 填入伺服器的基底網址，例如 `https://gateway.example.com/v1`。OpenDive 會自動加上 `/chat/completions`。在 **Model** 填入伺服器提供的模型 ID。若伺服器允許匿名存取，**API key** 可留空。

只連接你信任的伺服器，它會收到請求內容及必要的螢幕截圖。遠端連線請使用 HTTPS。本機伺服器可用 `http://127.0.0.1:8080/v1`，請依實際設定調整連接埠。若要使用語音，請啟動[本機 Whisper](../local.md#add-voice-with-whisper)，再按 **Refresh**。

<a id="local"></a>

## 在本機執行

- **Ollama.** 啟動 Ollama，執行 `ollama pull qwen3-vl:2b-instruct`，在 **Settings → Connection** 選擇該模型。預設位址為 `127.0.0.1:11434`；離線前請關閉 Ollama 雲端功能。
- **MonstarX Studio.** 在 Mac 或 Windows 的 Studio 載入支援影像的模型，關閉網路共享，使用連接埠 `8080` 的本機 API。回 OpenDive 選 **MonstarX Studio**、按 **Refresh** 後儲存設定。Studio 0.6.0 須關閉 **Memory Saver** 才能讀取影像。
- **Whisper.** 以下指令需要 Node.js 22.18+ 或 24、CMake、C++ 工具鏈、curl、tar。會下載 148 MB 的多語 `base` 模型，加上 `--small` 則下載 488 MB 的模型。啟動服務後按 **Refresh**，確認顯示 **Whisper ready**。辨識結果若符合內建指令，就不用擷取畫面或呼叫視覺模型。誤判可能引發操作，請隨時能按 **Stop**。

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** 在 Studio 的原始碼資料夾執行下列指令，模型檔案約 6.8 GB。在 OpenDive 選 **MiniCPM Live**，就能詢問變動的螢幕畫面並收到文字回覆。每秒傳送音訊與一張 JPEG 到本機，無聲時也會傳送。要操作桌面請搭配視覺模型與 Whisper。**Stop** 結束工作階段，使用 `--memory-saver` 時也會釋放模型。以 <kbd>Ctrl</kbd> + <kbd>C</kbd> 停止終端機中的伺服器。

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## 反應速度

**為什麼用 ChatGPT 時要等好幾秒？** 改用 Cua Driver 之前的[捲動測試](../fast-voice.md)在搭載 M3 Max 的 Mac 上用本機 Whisper 辨識合成語音。從語音結束到測試視窗開始捲動，暖機後 10 次測試的中位數為 **266 毫秒**。雖然已連上 ChatGPT，捲動時並未擷取畫面，也沒有呼叫 ChatGPT。

在另一次 [Linux 桌面測試](../../demo/desktop/README.md#how-long-i-waited)中，GPT-6.3 Astra Fast 處理了 6 個語音請求。從語音結束到模型要求執行第一個動作，中位數為 **3.47 秒**。開啟選單、查看結果和繼續操作還需要時間。這兩組資料都無法預測在 Windows 上完成整項工作要多久。

我寫下了應用程式如何選擇截圖時機、為什麼多個模型都找錯了同一個核取方塊，以及測試即時音訊和影像的心得。[技術文章](https://elreco.github.io/opendive/inside-opendive/)

Skydive 在執行動作時也會追蹤音訊與畫面。我未找到支援完整桌面工作階段的 OpenAI 公開 API。Gemini Live 可在執行時繼續串流，影片上限為每秒一格，畫面變化可能要近一秒才會送達。OpenDive 優先辨認內建指令，依需要取得畫面。

測試中，模擬畫面在語音中途從藍色變成紅色，兩種模型各四次皆回報紅色。Gemini 4 Live（Google）連線中位數 0.83 秒，語音結束至第一個動作請求為 1.31 秒。Gemini 3.8 Live（OpenRouter）分別為 3.47 秒與 1.16 秒。測試以合成語音呼叫真實 API，計時在點按或按鍵前停止，與 Skydive 的點按指標不同。

在 48 GB 的 M3 Max 上，預熱的 Whisper 從發聲結束到要求捲動用時 369 ms，重試為 309 ms，兩次皆省略截圖。下表顯示定位七個介面控制項的耗時中位數及命中數。由圖片已放入記憶體時開始，到檢查標記位置後結束，也納入未命中的嘗試。

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live 在六次預熱測試都辨識出新的顏色，文字回覆中位數為 1.31 秒。另外一次測試中，Studio 的 **Memory Saver** 將伺服器取樣的記憶體峰值由 11.47 GiB 降為 9.89 GiB。

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## 使用費用

OpenDive 免費。內建指令與本機模型沒有 API 費用。ChatGPT 使用 Codex 額度。下表以每小時 30 條、每條 6 秒的一次動作與一次後續回覆、每三條重開一個工作階段估算美元費用。兩種 Gemini Live 情境執行一樣多的指令，費用差異在共享時間。

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## 內建指令

如果仍在共享音訊或畫面，先按 **Stop**，再將指令輸入指令列。`open calculator`、`open files`、`open browser` 可開啟環境中對應的應用程式。`scroll down`、`scroll up 400` 與 `scroll down a little` 捲動游標下方區域。

也可試 `next tab`、`zoom in`、`open downloads`、`select all` 和 `bold the selection`。`click` 用 <kbd>Enter</kbd> 送出，在指標所在處點按。`type Hello` 輸入到使用中的應用程式。`press primary+a` 在 Mac 是 Command+A，在 Windows 與 Linux 是 Ctrl+A。`label Look here` 可短暫顯示標籤。

`screenshot` 將截圖複製到剪貼簿並取代原有內容。`record 3` 將無聲 WebM 存到 Movies 或 Videos，範圍為 1 至 15 秒。Apple Silicon Mac 在指令列已開啟時執行 20 次 `label`，從送出到更新疊層的中位數為 7.7 ms，第 95 百分位為 10.1 ms，未計入螢幕重新整理。

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## 疑難排解

**Windows 上反應慢？** 開啟一個能向下捲動的長網頁，把滑鼠游標移到內文上，在指令列輸入 `scroll down`，按 <kbd>Enter</kbd>。這一步不需要語音辨識或模型。如果這一步也慢，回報時請註明。若只有使用模型時慢，請附上連線方式、模型、輸入方式（文字或語音），以及等到第一個動作大約花了多久。

點按不準時，用空白文件檢查顯示比例及視窗焦點。Hyprland 需 XWayland、`grim`、`wtype`、`wlrctl`。目前無法操控其他 Wayland 桌面。Linux 需要狀態通知服務才能顯示系統匣圖示，儲存金鑰要解鎖 Secret Service 或 KWallet。模型清單空白時啟動本機服務再按 **Refresh**，出現 **Text only** 則檢查 Whisper。Omarchy 使用前請先測試停止快速鍵，以一般使用者身分執行。

[Linux / Omarchy](../linux.md) · [`opendive.lua`](../../packaging/omarchy/opendive.lua) · [GitHub Issues](https://github.com/elreco/opendive/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## 從原始碼建置

我用 Codex 中的 [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) 撰寫程式與測試、降低延遲，並為三個平台打包。

使用 Node.js 24 與 npm。Linux 須先安裝[桌面工具](../linux.md)。

```sh
git clone https://github.com/elreco/opendive.git
cd opendive
npm ci
npm run driver
npm start
```

`npm run check` 檢查格式並執行離線測試。`npm run smoke` 以合成畫面執行隔離的圖形測試。`npm run pack` 建置未封裝程式，`npm run dist` 產生安裝檔。`npm run test:local -- ollama` 測試本機模型。`npm run test:gemini` 呼叫真實 API，可能收費。

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

OpenDive 是獨立專案。可依 [MIT 授權條款](../../LICENSE)使用、修改和分支。使用時無須 OpenDive 帳號或私有後端。第三方模型、工具及服務另有條款。[測試致謝](../../demo/README.md#credits)。

© 2026 Saad Kamal
