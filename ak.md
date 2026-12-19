[← Kasa ahorow](README.md) · Akan · [English](../../README.md)

# OpenDive — Dwumadi a ne koodu da hɔ ma obiara a eye paa a wubetumi de asi OpenAI Skydive ananmu

<p align="center">
  <a href="https://elreco.github.io/opendive/"><img src="../banner.png" width="600" alt="OpenDive"></a>
</p>

**OpenDive yɛ AI boafo a wubetumi de adi dwuma kwa wɔ macOS, Windows ne Linux so.** Fa wo nne anaa nkyerɛwee ka kyerɛ no sɛ ɛmmue dwumadi bi, ɛnklik anaa ɛnkyerɛw wɔ mfɛnsere ahorow mu. Fa [ChatGPT](#connections) di dwuma fa Codex so, paw [Gemini Live](#connections) anaa fa [Ollama](#local) ne [Whisper](#local) di dwuma a intanɛt nni hɔ.

**[Twe OpenDive](#download)** · [Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo) · [Hyɛ ase](#quick-start) · [OpenDive ne OpenAI Skydive](#compare)

<p align="center">
  <a href="https://elreco.github.io/opendive/#demo"><img src="../demo/opendive.gif" width="640" alt="Amazon · OpenDive · 28 s"></a>
</p>

[▶ Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo)  ·  [♫ OpenDive Sessions · 16 s](https://elreco.github.io/opendive/#mix)

[Ahyɛde a ɛyɛ adwuma wɔ kɔmputa no so](#commands) · [Paw nkitahodi](#connections) · [AI a ɛyɛ adwuma wɔ wo kɔmputa no so](#local) · [Mmuae no ahoɔhare](#latency) · [Ɛka](#costs) · [Fa koodu no yɛ OpenDive](#build-from-source)

<a id="download"></a>

## Twe OpenDive

[↓ OpenDive · Windows / macOS / Linux](https://elreco.github.io/opendive/download/) · [GitHub · ZIP](https://github.com/elreco/opendive/archive/refs/heads/main.zip) · [Fa koodu no yɛ OpenDive](#build-from-source) · [Linux / Omarchy](../linux.md)

Sɛ wode di dwuma sɛnea wɔtaa yɛ a, [Cua Driver](../cua-driver.md) nko ara na ebue app ahorow no na ɛhwɛ mouse ne keyboard no so.

[X11](../linux.md) · [Omarchy / Hyprland](../linux.md#3-set-up-shortcuts-on-omarchy) · [niri / Sway](../linux.md#niri-and-sway)

[GNOME / Wayland · Fa koodu no yɛ OpenDive](../linux.md#gnome-on-wayland)

**Windows** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Fa **Settings → Preferences → Check for Updates** anaa sistem tray hwehwɛ nea wɔayɛ no foforo. Sɛ wopɛ a, paw **Check GitHub daily for updates**. Wubetumi ahyehyɛ foforo no wɔ Mac ne Linux AppImage dwumadi no mu. Sɛ wode tar.gz di dwuma a, yɛ no foforo wo nsa ano.

<a id="quick-start"></a>

## Hyɛ ase

1. Wunni akawnt? Paw **Skip for now**. Kyerɛw `label Akwaaba` na mia <kbd>Enter</kbd>. “Akwaaba” bɛda adi. Kyerɛw `open downloads` na fa bue Downloads folda no.
2. Sɛ wopɛ sɛ wokasa anaa wubisa skrin no ho asɛm a, bue **Settings → Connection** na paw **Voice** anaa **Live audio + video**. Sɛ wowɔ Google AI Studio safoa a, Gemini 4 Live na ɛdi kan. OpenDive tumi hu ChatGPT akawnt a wɔabue wɔ Codex mu nso. Paw **Continue → Check all permissions**. Wɔ Mac so, ma **Accessibility** ne **Screen Recording** kwan, na sɛ wobisa a, bue OpenDive bio. Ma **Microphone** kwan ma nne. Windows ntumi nni mfɛnsere a admin tumi wom so. Linux hwɛ kɔmputa nnwinnade no.
3. Paw **Start listening** anaa **Use text only**. Sɛ ɛyɛ AI a ɛkenkan nkyerɛwee a, paw **Save changes**. Wubehu nea ɔde dwumadi no ma ne AI ko no wɔ baabi a wokyerɛw no ase. Fa <kbd>Ctrl</kbd> + <kbd>Space</kbd> anaa **Show OpenDive** a ɛwɔ sistɛm no mu bue adwumahyɛbea no. Sɛ ɛreyɛ adwuma a, ɛhintaw. Hwɛ **Preferences** bere a ɔkwan tiawa no ne foforo hyia.

Wɔ Mac so, paw **Settings → Permissions → Microphone → Allow**. Sɛ wɔamma kwan a, ma OpenDive kwan wɔ macOS **Privacy & Security → Microphone** mu, to no mu koraa na bue no bio.

### Fa wo kasa di dwuma

Bue **Settings → Connection → Language**. Paw **Automatic** na kasa nsesa anaa paw Akan. Fa AI a ɛte Twi sɔ `Dɛn na wuhu?` hwɛ. Ahyɛde a edidi so no tumi yɛ adwuma a AI nka ho.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Ahyɛde a ɛyɛ adwuma wɔ kɔmputa no so

| Ahyɛde | Nea ɛba |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Ebue dwumadi a ɛwɔ kɔmputa no so. |
| `scroll down` · `scroll up 400` | Ɛpia krataafa no wɔ baabi a pointer no si. |
| `click` | Ɛmia baabi a pointer no si. Fa Enter mena. |
| `type Hello` | Ɛkyerɛw “Hello” wɔ dwumadi a ɛwɔ anim no mu. |
| `press primary+a` | Ɛde Command+A mena wɔ Mac so anaa Ctrl+A wɔ Windows ne Linux so. |
| `label Akwaaba` · `label Look here` | Ɛda nkyerɛwee bi adi bere tiaa bi. |
| `screenshot` | Ɛde skrin no mfonini si nea woakɔpi no ananmu. |
| `record 3` | Ɛkora WebM a nne nni mu wɔ Movies anaa Videos mu. Paw simasin 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Mia **Stop** wɔ adwumahyɛbea no anaa sistɛm tray mu ansa na woakyerɛw ahyɛde, sɛ wopɛ sɛ wugyae nkyɛmu a. <kbd>Esc</kbd> gyae adwuma sɛ ɔkwan tiawa no yɛ adwuma. Mia bio wɔ simasin baako mu na ɛde adwumahyɛbea no sie. Wɔ Hyprland so, hyehyɛ [Super + Alt + Esc](../../packaging/omarchy/opendive.lua) anaa fa `opendive --stop`. Nea ayɛ dada no, Stop ntumi nsan mfa.

## OpenDive · ▶

| [**Amazon · OpenDive · 28 s**](https://elreco.github.io/opendive/#demo) · [MP4](https://elreco.github.io/opendive/demo/orders.mp4) | [**OpenDive Sessions · 16 s**](https://elreco.github.io/opendive/#mix) · [MP4](https://elreco.github.io/opendive/demo/mix.mp4) |
| --- | --- |
| [![Amazon · OpenDive](../demo/orders-preview.jpg)](https://elreco.github.io/opendive/#demo) | [![OpenDive Sessions](../demo/mix-preview.jpg)](https://elreco.github.io/opendive/#mix) |

### OpenDive mfɛnsere

| Ahyɛde | Voice |
| --- | --- |
| ![Ahyɛde](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |
| ![Change request](../screenshots/steer.png) | ![Simulate actions](../screenshots/simulation.png) |

[Session activity](../screenshots/activity.png) · [OpenDive 1.9.11](https://github.com/elreco/opendive/releases/tag/v1.9.11) · [Microsoft Store](https://apps.microsoft.com/detail/9PC95D0GF9H9)

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="compare"></a>

## OpenDive ne OpenAI Skydive

| | OpenDive | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Twe OpenDive | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Paw nkitahodi | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Ɛka](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Mehia ChatGPT anaa?** Dabi. Wubetumi de ahyɛde a ɛka dwumadi no ho no adi dwuma a wunni akontaabu. Ebia intanɛt so nnwuma bi begye sika.

**Metumi de me nne adi dwuma a minnya intanɛt anaa?** Yiw. Twe mfonini nhwehwɛmu model ne Whisper a ɛte kasa bebree. Ma abien no nyinaa nyɛ adwuma wɔ wo kɔmputa no so na dum Ollama cloud no. [AI a ɛyɛ adwuma wɔ wo kɔmputa no so](#local)

**Dɛn na metumi abisa?** “Kyerɛ me bɔtn a wɔde dum maekrofon no.”

[OpenDive vs. OpenAI Skydive (English)](../../README.md#opendive-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Paw nkitahodi

| Nkitahodi | Sɛnea ɛyɛ adwuma |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | Paw **Sign in** anaa fa `codex login`. Sɛ wugyae kasa kakra a, ɛmena nne no fã ne skrin mfonini. Wɔ AI a ɛgye tom mu no, **Fast** ne **Ultrafast** tew twɛn bere fi 360 kɔ 260 ms na ebetumi adi Codex kyɛfa no mu pii. Sɛ abisade bi antumi anyɛ a, ɛnsakra nkɔ API ka so. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | Ɛmena nne ne skrin titiriw bere a ɛretie wo. Fa `gemini-4-live` ne Google safoa anaa `google/gemini-3.8-live` ne OpenRouter safoa a ɛwɔ realtime tumi (alpha) di dwuma. Sɛ ɛyɛ nkyerɛwee nko a, ɛmena mfonini bere a ehia. |
| OpenAI API · Realtime | Fa OpenAI API safoa foforo a ɛwɔ Realtime kwan. `gpt-realtime-2.1` na ɛdi kan. Sɔ mini hwɛ wɔ ahyɛde tiaa ho. Ɛmena mfonini bere a wufi ase kasa ne bere a skrin no sesa ansa na woagyae kasa. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Kyerɛw gateway safoa, na paw `google/gemini-4-neon-fast`, AI a egye mfonini ne nnwinnade, anaa `provider/model` ID. Fast bo yɛ den. Whisper dan nne nkyerɛwee wɔ wo kɔmputa no so. Vercel ne AI dwumadi no gye nkyerɛwee ne mfonini a ehia. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | `google/gemini-4-neon` na ɛdi kan sɛ ɛwɔ hɔ a. Paw AI a egye mfonini ne nnwinnade. **Voice** gye nne tiaa bi. OpenRouter ne nea ɔde AI no ma gye abisade. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Fa nsafoa no hyɛ **Settings → Connection** anaa hyɛ nsakrae a ɛsɛ ansa na woafi ase. OpenRouter akwan abien no de safoa baako di dwuma. Sɛ wosakra nea ɔde dwumadi no ma a, egyae tie a ɛyɛ ankasa. Dum cloud wɔ [Ollama](https://ollama.com/download), fa `ollama pull qwen3-vl:2b-instruct`, na paw AI wɔ `127.0.0.1:11434`. Wɔ [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) wɔ Mac anaa Windows so, bue AI a ɛte mfonini ase te sɛ Qwen4. Dum nkitahodi a wɔkyɛ, ma API no ntena `127.0.0.1:8080`, na mia **Refresh**.

<a id="local"></a>

## AI a ɛyɛ adwuma wɔ wo kɔmputa no so

Sɛ wotwe AI no wie a, akwannu a ɛwɔ kɔmputa no so no tumi yɛ adwuma a intanɛt nni hɔ. Fa Whisper a efi Studio koodu no mu ka Ollama, Studio anaa Vercel ho ma nne. Ehia Node.js 22.18+ anaa 24, CMake, C++, curl ne tar. Ɛtwe `base` a ɛte kasa pii (148 MB). Fa `--small` ka nhyehyɛe no ho ma 488 MB. Ma server no nkɔ so nyɛ adwuma, mia **Refresh**, na hwɛ **Whisper ready**. Ahyɛde a wohu no pɛpɛɛpɛ nhia mfonini AI. Whisper yi nni Akan koodu. Twerɛ anaa paw nne AI a ɛte wo kasa.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** de MiniCPM-o 4.5 a ɛwɔ kɔmputa no so (bɛyɛ 6.8 GB) di dwuma. Egye nne ne mfonini baako simasin biara, sɛ woyɛ dinn mpo, na ɛde nkyerɛwee bua. Sɛ wopɛ sɛ wode nne mia bɔtn anaa wokyerɛw a, fa mfonini AI ne Whisper. Fa ahyɛde a edidi so no di dwuma wɔ Studio folda mu.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Ankorankoro nsɛm

Gemini Live ne MiniCPM Live kyɛ maekrofon ne skrin titiriw no sɛ woyɛ dinn mpo. MiniCPM yɛ adwuma wɔ kɔmputa no so na sɛ egyae mpofirim a, ebetumi agyaw fael bere tiaa bi. **Listen automatically on launch** fi ase kyɛ bere a wubue no. To ankorankoro mfɛnsere mu, na hwɛ biribiara a ɛyɛ. AI betumi amia baabi a ɛmfata anaa afa krataafa nsɛm sɛ ahyɛde.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Mmuae no ahoɔhare

Wɔ sɔhwɛ mu no, akyi kɔla sesaa fii bruu kɔɔ kɔkɔɔ wɔ kasa no mfinimfini. Mmuae awotwe nyinaa kae sɛ kɔkɔɔ. Bere a ɛde hyehyɛ nkitahodi ne bere a efi kasa awiei kɔ abisade a edi kan no yɛ 0.83 ne 1.31 s ma Gemini 4 Live, ne 3.47 ne 1.16 s ma Gemini 3.8 Live wɔ OpenRouter. Wɔankan bɔtn a ɛmia no. Gemini tumi mena [mfonini baako simasin biara](https://aistudio.google.com/docs/live-api/capabilities#sending-video). [Skydive](https://learn.chatgpt.com/docs/features/skydive) sɔhwɛ no susuw bere a ɛde hu nsakrae na ɛmia bɔtn.

Wɔ M3 Max a ɛwɔ 48 GB so, Whisper a ayɛ krado no de ahyɛde a ɛpia krataafa no mena 369 ms wɔ nne a etwa to no akyi, na ɛyɛɛ 309 ms bere a wɔsan yɛe. Anhia mfonini. `label` sɔhwɛ 20 a adwumahyɛbea no abue no mfinimfini yɛ 7.7 ms. Tebea no kyerɛ sɔhwɛ ason wɔ AI biara ho, fi mfonini a ɛwɔ memory mu kosi sɛ wɔhwɛ agyiraehyɛde no. MiniCPM huu kɔla foforo no mprɛnsa abien nyinaa, 1.31 s wɔ mfinimfini. Wɔ sɔhwɛ foforo mu, Memory Saver tew memory a ɛdɔɔso sen biara fi 11.47 kɔ 9.89 GiB.

| AI a ɛte mfonini ase | Bere a ɛwɔ mfinimfini | Nsɛnkyerɛnne a eduu baabi a ɛsɛ |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[OpenDive](https://elreco.github.io/opendive/inside-opendive/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Ɛka

OpenDive yɛ kwa. Ahyɛde ne AI a ɛwɔ kɔmputa so no nni API ka. ChatGPT de Codex kyɛfa di dwuma. USD akontaa no gyina ahyɛde 30 a emu biara yɛ simasin asia wɔ dɔnhwerew mu, adwuma ne akyi asɛm baako wɔ ahyɛde biara ho, ne nhyiam foforo wɔ ahyɛde abiɛsa akyi. Bere a wɔkyɛ skrin no na ɛsono wɔ Gemini Live nkyerɛwde abien no mu.

| Nkitahodi | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Siesie ɔhaw

Sɛ AI ahorow biara nna adi a, hyɛ server no ase na mia **Refresh**. Sɛ wuhu **Text only** a, hwɛ Whisper ne maekrofon kwan. Wɔ Mac so bue bio bere a woama kwan no. Wɔ Linux so hwɛ nnwinnade ne sistɛm tray, na bue Secret Service anaa KWallet sɛ wopɛ sɛ wode safoa sie. Gyae sɛ ɛmia baabi a ɛmfata. Yi AI akɛse foforo fi memory mu sɛ MiniCPM mmue a.

<a id="build-from-source"></a>

## Fa koodu no yɛ OpenDive

Wɔde [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) wɔ Codex mu yɛɛ dwumadi, sɔhwɛ ne fael a wɔde hyehyɛ no.

Fa Node.js 24 ne npm. Wɔ Linux so, di kan hyehyɛ [kɔmputa nnwinnade](../linux.md).

```sh
git clone https://github.com/elreco/opendive.git
cd opendive
npm ci
npm run driver
npm start
```

Fa `npm run check` sɔ koodu no hwɛ a intanɛt nni hɔ, `npm run smoke` sɔ skrin no hwɛ, ne `npm run test:local -- ollama` sɔ kɔmputa AI hwɛ. `npm run pack` ne `npm run dist -- --publish never` yɛ fael a wɔde hyehyɛ. `npm run test:gemini` betumi de API ka aba.

## Ntoboa ne tumi krataa

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/elreco/opendive/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

OpenDive yɛ dwumadi a ɛde ne ho wɔ MIT tumi krataa ase. Wubetumi de adi dwuma, asesa anaa ayɛ wo de. Enhia OpenDive akawnt anaa server a ɛyɛ kokoam. Nnwinnade ne AI a efi afoforo nkyɛn no wɔ wɔn ankasa nhyehyɛe. Hokwan 2026 Saad Kamal ne wɔn a wɔboa OpenDive.
