[← Zilankhulo](README.md) · Chichewa · [English](../../README.md)

# OpenDive — Pulogalamu yabwino kwambiri ya khodi yotseguka yolowa m’malo mwa OpenAI Skydive

<p align="center">
  <a href="https://elreco.github.io/opendive/"><img src="../banner.png" width="600" alt="OpenDive"></a>
</p>

**OpenDive ndi wothandizira wa AI waulere pa macOS, Windows ndi Linux.** Muuzeni ndi mawu kapena pomulembera kuti atsegule mapulogalamu, adine mabatani ndi kulemba m’mawindo osiyanasiyana. Gwiritsani ntchito [ChatGPT](#connections) kudzera mu Codex kapena sankhani [Gemini Live](#connections). Popanda intaneti, gwiritsani ntchito [Ollama](#local) ndi [Whisper](#local).

**[Tsitsani pulogalamu](#download)** · [Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo) · [Kuyamba kugwiritsa ntchito](#quick-start) · [Kuyerekezera OpenDive ndi OpenAI Skydive](#compare)

<p align="center">
  <a href="https://elreco.github.io/opendive/#demo"><img src="../demo/opendive.gif" width="640" alt="Amazon · OpenDive · 28 s"></a>
</p>

[▶ Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo)  ·  [♫ OpenDive Sessions · 16 s](https://elreco.github.io/opendive/#mix)

[Malamulo a m’kompyuta](#commands) · [Sankhani kulumikiza](#connections) · [Mitundu yoyenda m’kompyuta](#local) · [Liwiro la mayankho](#latency) · [Mtengo](#costs) · [Mangani ndi khodi](#build-from-source)

<a id="download"></a>

## Tsitsani pulogalamu

[↓ OpenDive · Windows / macOS / Linux](https://elreco.github.io/opendive/download/) · [GitHub · ZIP](https://github.com/elreco/opendive/archive/refs/heads/main.zip) · [Mangani ndi khodi](#build-from-source) · [Linux / Omarchy](../linux.md)

Nthawi zonse, [Cua Driver](../cua-driver.md) yokha ndi imene imatsegula mapulogalamu ndi kuwongolera mbewa ndi kiyibodi.

[X11](../linux.md) · [Omarchy / Hyprland](../linux.md#3-set-up-shortcuts-on-omarchy) · [niri / Sway](../linux.md#niri-and-sway)

[GNOME / Wayland · Mangani ndi khodi](../linux.md#gnome-on-wayland)

**Windows** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Onani zosintha mu **Settings → Preferences → Check for Updates** kapena pa thireyi. Ngati mukufuna, yatsani **Check GitHub daily for updates**. Mac ndi Linux AppImage zingathe kuyika zosintha mkati mwa pulogalamuyo. Sinthani paketi ya tar.gz pamanja.

<a id="quick-start"></a>

## Kuyamba kugwiritsa ntchito

1. Poyesa popanda akaunti, sankhani **Skip for now**. Lembani `label Moni` ndipo dinani <kbd>Enter</kbd>. “Moni” ioneka pa sikirini. Lembani `open downloads` kuti mutsegule foda ya Downloads.
2. Kuti mulankhule kapena kufunsa za chophimba, tsegulani **Settings → Connection** ndipo sankhani **Voice** kapena **Live audio + video**. Ndi kiyi ya Google AI Studio, Gemini 4 Live imabwera poyamba. OpenDive ikhoza kupeza kulowa kwa ChatGPT mu Codex. Dinani **Continue → Check all permissions**. Pa Mac lolani **Accessibility** ndi **Screen Recording**, kenako tsegulaninso mukafunsidwa. Lolani **Microphone** pa mawu. Windows siyilamulira mawindo okhala ndi ufulu wa woyang’anira. Linux imayang’ana zida.
3. Sankhani **Start listening** kapena **Use text only**. Pa mtundu wolemba, dinani **Save changes**. Wopereka ndi mtundu amaoneka pansi pa malo olembera. Tsegulani bala ndi <kbd>Ctrl</kbd> + <kbd>Space</kbd> kapena **Show OpenDive** pa thireyi. Bala imabisika pogwira ntchito. Yang’anani **Preferences** ngati pali vuto ndi njira yachidule.

Pa Mac, sankhani **Settings → Permissions → Microphone → Allow**. Ngati chilolezo chakanidwa, lolani OpenDive mu **Privacy & Security → Microphone** ya macOS, tulukani mu pulogalamuyi ndi kuitsegulanso.

### Gwiritsani ntchito chilankhulo chanu

Tsegulani **Settings → Connection → Language**. **Automatic** imasintha zilankhulo, kapena sankhani Chichewa. Yesani `Kodi pa sikirini pali chiyani?` ndi mtundu womva Chichewa. Malamulo ali pansipa amagwira ntchito popanda mtundu wa AI.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Malamulo a m’kompyuta

| Lamulo | Zotsatira |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Imatsegula pulogalamu yomwe ilipo. |
| `scroll down` · `scroll up 400` | Imasuntha pansi pa cholozera. |
| `click` | Imadina pomwe pali cholozera. Tumizani ndi Enter. |
| `type Hello` | Imalemba “Hello” mu pulogalamu yogwira. |
| `press primary+a` | Imatumiza Command+A pa Mac kapena Ctrl+A pa Windows ndi Linux. |
| `label Moni` · `label Look here` | Imaonetsa chizindikiro cha kanthawi. |
| `screenshot` | Imaika chithunzi cha chophimba m’malo mwa zomwe zili m’bolodi lokopera. |
| `record 3` | Imasunga WebM yopanda mawu mu Movies kapena Videos. Sankhani masekondi 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Dinani **Stop** pa bala kapena pa thireyi kutha kugawana musanalembe. <kbd>Esc</kbd> imayimitsa ntchito ngati njira yachidule ikugwira. Kuyidinanso mkati mwa sekondi kumabisa bala. Pa Hyprland ikani [Super + Alt + Esc](../../packaging/omarchy/opendive.lua) kapena yendetsani `opendive --stop`. Zomwe zinachitika kale zimatsalabe.

## OpenDive · ▶

| [**Amazon · OpenDive · 28 s**](https://elreco.github.io/opendive/#demo) · [MP4](https://elreco.github.io/opendive/demo/orders.mp4) | [**OpenDive Sessions · 16 s**](https://elreco.github.io/opendive/#mix) · [MP4](https://elreco.github.io/opendive/demo/mix.mp4) |
| --- | --- |
| [![Amazon · OpenDive](../demo/orders-preview.jpg)](https://elreco.github.io/opendive/#demo) | [![OpenDive Sessions](../demo/mix-preview.jpg)](https://elreco.github.io/opendive/#mix) |

### Mawindo a OpenDive

| Lamulo | Voice |
| --- | --- |
| ![Lamulo](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |
| ![Change request](../screenshots/steer.png) | ![Simulate actions](../screenshots/simulation.png) |

[Session activity](../screenshots/activity.png) · [OpenDive 1.9.11](https://github.com/elreco/opendive/releases/tag/v1.9.11) · [Microsoft Store](https://apps.microsoft.com/detail/9PC95D0GF9H9)

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="compare"></a>

## Kuyerekezera OpenDive ndi OpenAI Skydive

| | OpenDive | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Tsitsani pulogalamu | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Sankhani kulumikiza | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Mtengo](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Kodi ndikufunika ChatGPT?** Ayi. Malamulo omwe ali kale mu pulogalamuyi amagwira ntchito popanda akaunti. Ntchito za pa intaneti zingafune ndalama zina.

**Kodi ndingalamule ndi mawu popanda intaneti?** Inde. Tsitsani modeli yomvetsa zithunzi ndi Whisper ya zilankhulo zambiri. Yendetsani zonse ziwiri pa kompyuta yanu ndipo zimitsani ntchito za cloud za Ollama. [Mitundu yoyenda m’kompyuta](#local)

**Kodi ndingapemphe OpenDive kuchita chiyani?** “Ndionetse batani lozimitsira maikolofoni.”

[OpenDive vs. OpenAI Skydive (English)](../../README.md#opendive-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Sankhani kulumikiza

| Kulumikiza | Mmene zimagwirira ntchito |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | Sankhani **Sign in** kapena yendetsani `codex login`. Mukapuma imatumiza kachigawo ka mawu ndi chithunzi. **Fast** ndi **Ultrafast** amachepetsa kupuma kuchokera pa 360 kufika pa 260 ms pa mitundu yogwirizana ndipo angagwiritse ntchito gawo lalikulu la Codex. Pempho likalephera silisintha kupita ku kulipira API. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | Imatumiza mawu ndi chophimba chachikulu pomvetsera. Gwiritsani ntchito `gemini-4-live` ndi kiyi ya Google kapena `google/gemini-3.8-live` ndi kiyi ya OpenRouter yololedwa realtime (alpha). Polemba zithunzi zimatumizidwa zikafunika. |
| OpenAI API · Realtime | Gwiritsani ntchito kiyi ina ya OpenAI API yokhala ndi Realtime. Chosankhidwa poyamba ndi `gpt-realtime-2.1`. Yesani mini pa malamulo achidule. Imatumiza chithunzi mukayamba kulankhula ndi china chophimba chikasinthidwa. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Ikani kiyi ya gateway ndi kusankha `google/gemini-4-neon-fast`, mtundu wovomereza zithunzi ndi zida, kapena ID ya `provider/model`. Fast ndi yokwera mtengo. Whisper imalemba mawu m’kompyuta. Vercel ndi wopereka mtundu amalandira mawu olembedwa ndi zithunzi zikafunika. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | Choyamba ndi `google/gemini-4-neon` ngati ilipo. Sankhani mtundu wolandira zithunzi ndi zida. **Voice** imalandira kachigawo ka mawu. OpenRouter ndi wopereka mtundu amalandira pempho. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Ikani makiyi mu **Settings → Connection** kapena m’malo a pulogalamu musanayambe. Njira ziwiri za OpenRouter zimagawana kiyi. Kusintha wopereka kumazimitsa kumvetsera kokha. Zimitsani mtambo wa [Ollama](https://ollama.com/download), yendetsani `ollama pull qwen3-vl:2b-instruct` ndi kusankha mtundu pa `127.0.0.1:11434`. Mu [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) pa Mac kapena Windows, lowetsani mtundu wa zithunzi ngati Qwen4, zimitsani kugawana pa netiweki, siyani API pa `127.0.0.1:8080` ndi kudina **Refresh**.

<a id="local"></a>

## Mitundu yoyenda m’kompyuta

Mukatsitsa mitundu, njira za m’kompyuta zimagwira ntchito popanda intaneti. Mu Ollama, Studio kapena Vercel, ikani Whisper yochokera ku khodi ya Studio kuti mugwiritse ntchito mawu. Mufunika Node.js 22.18+ kapena 24, CMake, C++, curl ndi tar. Kuyika kumatsitsa `base` wa zilankhulo zambiri (148 MB). Onjezani `--small` pa kukhazikitsa kuti mupeze 488 MB. Siyani seva ikuyenda, dinani **Refresh** ndikuona **Whisper ready**. Lamulo lodziwika molondola limagwira ntchito popanda mtundu wa zithunzi. Ngati Whisper ilibe chilankhulo chanu, lembani kapena sankhani mtundu womva chilankhulocho.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** imagwiritsa ntchito MiniCPM-o 4.5 m’kompyuta (pafupifupi 6.8 GB). Imalandira mawu ndi chithunzi pa sekondi iliyonse ngakhale mutakhala chete. Imayankha ndi zolemba. Kuti mudine kapena kulemba ndi mawu, gwiritsani ntchito mtundu wa zithunzi ndi Whisper. Yendetsani malamulo otsatirawa m’chikwatu cha Studio.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Zachinsinsi

Gemini Live ndi MiniCPM Live zimagawana maikolofoni ndi chophimba chachikulu ngakhale muli chete. MiniCPM imagwira m’kompyuta ndipo ingasiye mafayilo a kanthawi ikagwa. **Listen automatically on launch** imayamba kugawana mukatsegula. Tsekani mawindo achinsinsi ndipo yang’anirani zochita zake. Mtundu ungadina polakwika kapena kutenga mawu a pa tsamba ngati malamulo.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Liwiro la mayankho

Mu mayeso maziko anasintha kuchokera kubuluu kupita ku wofiira mkati mwa mawu. Mayankho asanu ndi atatu anati wofiira. Kulumikiza ndiponso kuchokera pakutha kwa mawu mpaka pempho loyamba kunatenga 0.83 ndi 1.31 s pa Gemini 4 Live, 3.47 ndi 1.16 s pa Gemini 3.8 Live ya OpenRouter. Kudina sikunawerengedwe. Gemini imatumiza [chithunzi chimodzi pa sekondi](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Mayeso a [Skydive](https://learn.chatgpt.com/docs/features/skydive) amawerenga kuona kusintha ndi kudina.

Pa M3 Max ya 48 GB, Whisper yokonzeka inapempha kusuntha pa 369 ms kuchokera ku mawu omaliza ndi 309 ms pobwereza. Sanafune chithunzi. Nthawi yapakati ya `label` pa mayeso 20 inali 7.7 ms. Tebulo lili ndi mayeso asanu ndi awiri pa mtundu, kuchokera ku chithunzi m’chikumbukiro mpaka kutsimikizira chizindikiro. MiniCPM inazindikira mtundu watsopano ka 6 pa 6, pakati pa 1.31 s. Pa mayeso ena Memory Saver inatsitsa kukumbukira kuchokera pa 11.47 kufika pa 9.89 GiB.

| Mtundu wa zithunzi | Nthawi yapakati | Zizindikiro zolondola |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[OpenDive](https://elreco.github.io/opendive/inside-opendive/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Mtengo

OpenDive ndi yaulere. Malamulo ndi mitundu ya m’kompyuta zilibe mtengo wa API. ChatGPT imagwiritsa ntchito gawo la Codex. Kuyerekezera kwa USD kuli ndi malamulo 30 a masekondi 6 mu ola, chochita ndi kutsatira pa lamulo, ndi gawo latsopano pa malamulo atatu. Mizere ya Gemini Live imasiyana ndi nthawi yogawana.

| Kulumikiza | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Kuthetsa mavuto

Mndandanda ukakhala wopanda kanthu, yambitsani seva ndi kudina **Refresh**. Mukaona **Text only**, yang’anani Whisper ndi chilolezo cha maikolofoni. Pa Mac tsegulaninso mutapereka chilolezo. Pa Linux yang’anani zida ndi thireyi ndipo tsegulani Secret Service kapena KWallet posunga kiyi. Imani ngati kudina kwayenda kolakwika. Chotsani mitundu ikuluikulu ngati MiniCPM siyiyamba.

<a id="build-from-source"></a>

## Mangani ndi khodi

Pulogalamuyi, mayeso ndi mapaketi zinapangidwa mu Codex ndi [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra).

Gwiritsani ntchito Node.js 24 ndi npm. Pa Linux yambani ndi [zida za pa desiki](../linux.md).

```sh
git clone https://github.com/elreco/opendive.git
cd opendive
npm ci
npm run driver
npm start
```

Yendetsani `npm run check` poyesa popanda intaneti, `npm run smoke` poyesa chophimba, ndi `npm run test:local -- ollama` poyesa mtundu wa m’kompyuta. `npm run pack` ndi `npm run dist -- --publish never` zimamanga mapaketi. `npm run test:gemini` ikhoza kulipiritsa API.

## Thandizo ndi layisensi

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/elreco/opendive/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

OpenDive ndi ntchito yodziyimira yokha yokhala ndi layisensi ya MIT. Mungagwiritse ntchito, kusintha kapena kupanga kope lanu. Akaunti ya OpenDive kapena seva yachinsinsi sifunika. Mitundu ndi mautumiki ena ali ndi malamulo awo. Ufulu wa olemba 2026 Saad Kamal ndi othandizira OpenDive.
