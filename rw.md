[← Indimi](README.md) · Ikinyarwanda · [English](../../README.md)

# OpenDive — Porogaramu ifite kode ifunguye irusha izindi gusimbura OpenAI Skydive

<p align="center">
  <a href="https://elreco.github.io/opendive/"><img src="../banner.png" width="600" alt="OpenDive"></a>
</p>

**OpenDive ni umufasha wa AI w’ubuntu kuri macOS, Windows na Linux.** Ukoresheje ijwi cyangwa inyandiko, musabe gufungura porogaramu, gukanda kuri buto no kwandika mu madirishya atandukanye. Koresha [ChatGPT](#connections) unyuze kuri Codex cyangwa uhitemo [Gemini Live](#connections). Ukoresheje [Ollama](#local) na [Whisper](#local) ushobora gukora udafite interineti.

**[Kumanura](#download)** · [Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo) · [Gutangiza](#quick-start) · [Itandukaniro rya OpenDive na OpenAI Skydive](#compare)

<p align="center">
  <a href="https://elreco.github.io/opendive/#demo"><img src="../demo/opendive.gif" width="640" alt="Amazon · OpenDive · 28 s"></a>
</p>

[▶ Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo)  ·  [♫ OpenDive Sessions · 16 s](https://elreco.github.io/opendive/#mix)

[Amabwiriza ya mudasobwa](#commands) · [Guhitamo ihuriro](#connections) · [Moderi zikora kuri mudasobwa](#local) · [Umuvuduko w’igisubizo](#latency) · [Ibiciro](#costs) · [Kubaka ukoresheje kode](#build-from-source)

<a id="download"></a>

## Kumanura

[↓ OpenDive · Windows / macOS / Linux](https://elreco.github.io/opendive/download/) · [GitHub · ZIP](https://github.com/elreco/opendive/archive/refs/heads/main.zip) · [Kubaka ukoresheje kode](#build-from-source) · [Linux / Omarchy](../linux.md)

Mu buryo busanzwe, [Cua Driver](../cua-driver.md) yonyine ni yo ifungura porogaramu ikanagenzura imbeba na mwandikisho.

[X11](../linux.md) · [Omarchy / Hyprland](../linux.md#3-set-up-shortcuts-on-omarchy) · [niri / Sway](../linux.md#niri-and-sway)

[GNOME / Wayland · Kubaka ukoresheje kode](../linux.md#gnome-on-wayland)

**Windows** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Reba ivugurura muri **Settings → Preferences → Check for Updates** cyangwa mu gace ka sisitemu. Niba ubishaka, shyiraho **Check GitHub daily for updates**. Mac na Linux AppImage bishobora gushyiramo ivugurura muri porogaramu. Vugurura pake ya tar.gz ubwawe.

<a id="quick-start"></a>

## Gutangiza

1. Kugira ngo uyigerageze nta konti, hitamo **Skip for now**. Andika `label Muraho` ukande <kbd>Enter</kbd>. “Muraho” iragaragara kuri ekara. Andika `open downloads` kugira ngo ufungure ububiko bwa Downloads.
2. Ku ijwi cyangwa ibibazo ku ekara, fungura **Settings → Connection**, uhitemo **Voice** cyangwa **Live audio + video**. Gemini 4 Live ni yo ibanza ku rufunguzo rwa Google AI Studio. OpenDive ishobora kubona konti ya ChatGPT yinjiye muri Codex. Hitamo **Continue → Check all permissions**. Muri Mac emerera **Accessibility** na **Screen Recording** wongere ufungure bisabwe. Emerera **Microphone** ku ijwi. Windows ntiyobora amadirishya afite ububasha bw’umuyobozi. Linux igenzura ibikoresho.
3. Hitamo **Start listening** cyangwa **Use text only**. Kuri moderi y’inyandiko kanda **Save changes**. Utanga serivisi na moderi bagaragara munsi y’ahandikirwa. Fungura umurongo na <kbd>Ctrl</kbd> + <kbd>Space</kbd> cyangwa **Show OpenDive** mu gace k’amashusho ya sisitemu. Umurongo urihisha mu kazi. Reba **Preferences** ku ihinanzira.

Kuri Mac hitamo **Settings → Permissions → Microphone → Allow**. Niba uruhushya rwanze, emerera OpenDive muri **Privacy & Security → Microphone** ya macOS, ufungire porogaramu burundu uyifungure bushya.

### Koresha ururimi rwawe

Fungura **Settings → Connection → Language**. Koresha **Automatic** guhindura indimi cyangwa uhitemo Ikinyarwanda. Gerageza `Ni iki kiri kuri ekara?` kuri moderi yumva Ikinyarwanda. Amabwiriza ari hasi akora nta moderi.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Amabwiriza ya mudasobwa

| Itegeko | Igikorwa |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Ifungura porogaramu ihari. |
| `scroll down` · `scroll up 400` | Izamura cyangwa imanura ahari akambi. |
| `click` | Ikanda aho akambi kari. Ohereza na Enter. |
| `type Hello` | Yandika “Hello” muri porogaramu ikora. |
| `press primary+a` | Yohereza Command+A kuri Mac cyangwa Ctrl+A kuri Windows na Linux. |
| `label Muraho` · `label Look here` | Yerekana inyandiko y’igihe gito. |
| `screenshot` | Ishyira ifoto mu bubiko bw’ibyakoporowe. |
| `record 3` | Ibika WebM itavuga muri Movies cyangwa Videos. Hitamo amasegonda 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Kanda **Stop** ku murongo cyangwa mu gace ka sisitemu kugira ngo urangize gusangira mbere yo kwandika. <kbd>Esc</kbd> ihagarika umurimo niba ihinanzira rikora. Kuyikanda bwa kabiri mu isegonda bihisha umurongo. Kuri Hyprland koresha [Super + Alt + Esc](../../packaging/omarchy/opendive.lua) cyangwa `opendive --stop`. Igikorwa cyabaye kigumaho.

## OpenDive · ▶

| [**Amazon · OpenDive · 28 s**](https://elreco.github.io/opendive/#demo) · [MP4](https://elreco.github.io/opendive/demo/orders.mp4) | [**OpenDive Sessions · 16 s**](https://elreco.github.io/opendive/#mix) · [MP4](https://elreco.github.io/opendive/demo/mix.mp4) |
| --- | --- |
| [![Amazon · OpenDive](../demo/orders-preview.jpg)](https://elreco.github.io/opendive/#demo) | [![OpenDive Sessions](../demo/mix-preview.jpg)](https://elreco.github.io/opendive/#mix) |

### Amadirishya ya OpenDive

| Itegeko | Voice |
| --- | --- |
| ![Itegeko](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |
| ![Change request](../screenshots/steer.png) | ![Simulate actions](../screenshots/simulation.png) |

[Session activity](../screenshots/activity.png) · [OpenDive 1.9.11](https://github.com/elreco/opendive/releases/tag/v1.9.11) · [Microsoft Store](https://apps.microsoft.com/detail/9PC95D0GF9H9)

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="compare"></a>

## Itandukaniro rya OpenDive na OpenAI Skydive

| | OpenDive | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Kumanura | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Guhitamo ihuriro | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Ibiciro](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Nkeneye ChatGPT?** Oya. Amabwiriza asanzwe muri porogaramu akora nta konti. Serivisi zo kuri interineti zishobora kwishyuza amafaranga y’inyongera.

**Nshobora gukoresha ijwi nta interineti?** Yego. Kurura moderi isobanukirwa amashusho na Whisper yumva indimi nyinshi. Bikoreshe byombi kuri mudasobwa yawe maze uzimye imikorere ya cloud ya Ollama. [Moderi zikora kuri mudasobwa](#local)

**Ni iki nasaba OpenDive?** “Nyereka buto yo kuzimya mikoro.”

[OpenDive vs. OpenAI Skydive (English)](../../README.md#opendive-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Guhitamo ihuriro

| Ihuriro | Uko rikora |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | Hitamo **Sign in** cyangwa ukoreshe `codex login`. Iyo uhagaze kuvuga yohereza agace k’ijwi n’ifoto. **Fast** na **Ultrafast** bigabanya akanya kuva kuri 360 kugera kuri 260 ms kuri moderi zibishobora, kandi bishobora gukoresha umugabane munini wa Codex. Ikibazo ntigihindurira ubwishyu kuri API. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | Yohereza ijwi na ekara nkuru mu gihe yumva. Koresha `gemini-4-live` ku rufunguzo rwa Google cyangwa `google/gemini-3.8-live` ku rwa OpenRouter rufite realtime (alfa). Ku nyandiko amashusho yoherezwa igihe akenewe. |
| OpenAI API · Realtime | Koresha urufunguzo rwihariye rwa OpenAI API rufite Realtime. Ibanza ni `gpt-realtime-2.1`. Gerageza mini ku mabwiriza magufi. Ifoto yoherezwa utangiye kuvuga, n’indi iyo ekara yahindutse. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Shyiramo urufunguzo rwa gateway, uhitemo `google/gemini-4-neon-fast` cyangwa moderi yakira amashusho n’ibikoresho, cyangwa ID ya `provider/model`. Fast irahenze. Whisper yandika ijwi kuri mudasobwa. Vercel n’utanga moderi bahabwa inyandiko n’amashusho akenewe. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | `google/gemini-4-neon` ibanza iyo ihari. Hitamo moderi yakira amashusho n’ibikoresho. **Voice** yakira n’agace k’ijwi. OpenRouter n’utanga moderi bahabwa ubusabe. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Shyira imfunguzo muri **Settings → Connection** cyangwa uzishyire mu mpinduragaciro mbere yo gutangira. Amahuriro abiri ya OpenRouter asangira urufunguzo. Guhindura utanga serivisi bizimya kumva byikora. Zimya serivisi y’igicu muri [Ollama](https://ollama.com/download), koresha `ollama pull qwen3-vl:2b-instruct`, uhitemo moderi kuri `127.0.0.1:11434`. Muri [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) kuri Mac cyangwa Windows, shyiramo moderi y’amashusho nka Qwen4, uzimye gusangira ku muyoboro, ugumishe API kuri `127.0.0.1:8080` maze ukande **Refresh**.

<a id="local"></a>

## Moderi zikora kuri mudasobwa

Moderi zimaze kumanurwa zikora nta interineti. Ongeraho ijwi muri Ollama, Studio cyangwa Vercel ukoresheje Whisper yo muri kode ya Studio. Hakenewe Node.js 22.18+ cyangwa 24, CMake, C++, curl na tar. Uburyo bukurikira bumanura `base` y’indimi nyinshi (148 MB). Ongeraho `--small` ku itegeko ryo gushyiramo kuri 488 MB. Seriveri ikomeze gukora, ukande **Refresh** urebe **Whisper ready**. Itegeko ryumviswe neza rikora ritanyuze muri moderi y’amashusho. Niba Whisper itumva ururimi rwawe, andika cyangwa uhitemo moderi y’ijwi irwumva.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** ikoresha MiniCPM-o 4.5 kuri mudasobwa, hafi 6.8 GB. Yakira ijwi n’ifoto buri segonda no mu gihe ucecetse, igasubiza yandika. Gukanda no kwandika n’ijwi bisaba moderi y’amashusho na Whisper. Koresha amabwiriza akurikira uri mu bubiko bwa Studio.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Ibanga

Gemini Live na MiniCPM Live bisangira mikoro na ekara nkuru n’iyo ucecetse. MiniCPM ikorera kuri mudasobwa, ikaba yasiga amadosiye y’igihe gito iramutse ihagaze gitunguranye. **Listen automatically on launch** itangira gusangira porogaramu ifunguwe. Funga amadirishya y’ibanga kandi ukurikirane ibikorwa. Moderi ishobora kwibeshya kuri buto cyangwa gufata amagambo yo ku rupapuro nk’amabwiriza.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Umuvuduko w’igisubizo

Mu igerageza, inyuma yahindutse iva ku bururu iba umutuku mu gihe cy’ijwi. Ibisubizo umunani byose byavuze umutuku. Igihe cyo guhuza n’icyo kuva ijwi rirangiye kugeza ku cyifuzo cya mbere byari 0.83 na 1.31 s kuri Gemini 4 Live, 3.47 na 1.16 s kuri Gemini 3.8 Live ya OpenRouter. Gukanda ntibyabazwe. Gemini yohereza [ifoto imwe mu isegonda](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Igerageza rya [Skydive](https://learn.chatgpt.com/docs/features/skydive) ribara kubona impinduka no gukanda.

Kuri M3 Max ya 48 GB, Whisper yiteguye yasabye kumanura ekara nyuma ya 369 ms uhereye ku jwi rya nyuma, na 309 ms isubiwemo. Ifoto ntiyakenewe. `label` yagize hagati ya 7.7 ms mu magerageza 20 umurongo ufunguye. Imbonerahamwe irimo igerageza ririndwi kuri moderi, kuva ku ifoto mu bubiko bw’igihe gito kugeza kugenzura ikimenyetso. MiniCPM yatahuye ibara rishya inshuro esheshatu kuri esheshatu muri 1.31 s. Mu kindi igerageza Memory Saver yagabanyije ububiko bwakoreshejwe cyane kuva kuri 11.47 kugera kuri 9.89 GiB.

| Moderi y’amashusho | Igihe cyo hagati | Ibimenyetso byageze neza |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[OpenDive](https://elreco.github.io/opendive/inside-opendive/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Ibiciro

OpenDive ni ubuntu. Amabwiriza na moderi bya mudasobwa nta kiguzi cya API. ChatGPT ikoresha umugabane wa Codex. Ikigereranyo cya USD gikoresha amabwiriza 30 y’amasegonda atandatu mu isaha, igikorwa no gukurikirana kuri buri bwiriza, n’isomo rishya nyuma y’amabwiriza atatu. Imirongo ya Gemini Live itandukaniye ku gihe cyo gusangira.

| Ihuriro | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Gukemura ibibazo

Urutonde ruramutse ruri ubusa, tangiza seriveri ukande **Refresh**. Niba **Text only** igaragara, genzura Whisper n’uruhushya rwa mikoro. Kuri Mac fungura bushya nyuma y’impushya. Kuri Linux genzura ibikoresho n’agace ka sisitemu, ufungure Secret Service cyangwa KWallet kubika urufunguzo. Hagarika iyo gukanda bitageze aho ushaka. Kuramo izindi moderi nini niba MiniCPM itajya mu bubiko.

<a id="build-from-source"></a>

## Kubaka ukoresheje kode

Porogaramu, ibizamini n’amapaki byakozwe muri Codex na [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra).

Koresha Node.js 24 na npm. Kuri Linux banza ushyiremo [ibikoresho bya mudasobwa](../linux.md).

```sh
git clone https://github.com/elreco/opendive.git
cd opendive
npm ci
npm run driver
npm start
```

Koresha `npm run check` kugenzura kode no gukora ibizamini nta interineti, `npm run smoke` kugerageza ibishushanyo, na `npm run test:local -- ollama` kuri moderi ya mudasobwa. `npm run pack` na `npm run dist -- --publish never` byubaka amapaki. `npm run test:gemini` ishobora kwishyurwa kuri API.

## Uruhare n’uruhushya

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/elreco/opendive/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

OpenDive ni umushinga wigenga ufite uruhushya rwa MIT. Ushobora kuwukoresha, kuwuhindura cyangwa gukora kopi yawe. Nta konti ya OpenDive cyangwa seriveri yihariye bisabwa. Serivisi na moderi by’abandi bifite amategeko yabyo. Uburenganzira 2026 Saad Kamal n’abaterankunga ba OpenDive.
