[← Afaanota](README.md) · Afaan Oromoo · [English](../../README.md)

# OpenDive — Filannoo madda banaa hundarra gaarii kan bakka OpenAI Skydive bu’u

<p align="center">
  <a href="https://elreco.github.io/opendive/"><img src="../banner.png" width="600" alt="OpenDive"></a>
</p>

**OpenDive gargaaraa AI bilisaa kan macOS, Windows fi Linux irratti hojjetudha.** Sagalee ykn barreeffamaan akka appii banu, qabduu cuqaasuu fi foddaalee adda addaa keessatti barreessu gaafadhu. [ChatGPT](#connections) karaa Codex fayyadamaa yookaan [Gemini Live](#connections) filadhaa. Intarneetii malee hojjechuuf [Ollama](#local) fi [Whisper](#local) fayyadamaa.

**[Buufadhaa](#download)** · [Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo) · [Jalqaba itti fayyadamaa](#quick-start) · [Walbira qabuu OpenDive fi OpenAI Skydive](#compare)

<p align="center">
  <a href="https://elreco.github.io/opendive/#demo"><img src="../demo/opendive.gif" width="640" alt="Amazon · OpenDive · 28 s"></a>
</p>

[▶ Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo)  ·  [♫ OpenDive Sessions · 16 s](https://elreco.github.io/opendive/#mix)

[Ajajoota kompiitaraa](#commands) · [Walqunnamtii filadhaa](#connections) · [Moodeelota kompiitaraa](#local) · [Saffisa deebii](#latency) · [Baasii](#costs) · [Koodii madda irraa ijaaruu](#build-from-source)

<a id="download"></a>

## Buufadhaa

[↓ OpenDive · Windows / macOS / Linux](https://elreco.github.io/opendive/download/) · [GitHub · ZIP](https://github.com/elreco/opendive/archive/refs/heads/main.zip) · [Koodii madda irraa ijaaruu](#build-from-source) · [Linux / Omarchy](../linux.md)

Haala idileetti, [Cua Driver](../cua-driver.md) qofatu appilikeeshinoota bana, maawusii fi kiiboordii toʼata.

[X11](../linux.md) · [Omarchy / Hyprland](../linux.md#3-set-up-shortcuts-on-omarchy) · [niri / Sway](../linux.md#niri-and-sway)

[GNOME / Wayland · Koodii madda irraa ijaaruu](../linux.md#gnome-on-wayland)

**Windows** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Haaromsa **Settings → Preferences → Check for Updates** ykn bakka mallattoolee sirnaa keessaa ilaalaa. Yoo barbaaddan **Check GitHub daily for updates** banaa. Mac fi Linux AppImage haaromsa keessaa fe’uu danda’u. Paakeejjii tar.gz harkaan haaromsaa.

<a id="quick-start"></a>

## Jalqaba itti fayyadamaa

1. Herrega malee yaaluuf **Skip for now** filadhaa. `label Akkam` barreessaatii <kbd>Enter</kbd> tuqaa. “Akkam” iskiriinii irratti mul’ata. Galmee Downloads banuuf `open downloads` barreessaa.
2. Sagaleedhaan ajajuuf ykn waa’ee iskiriinii gaafachuuf **Settings → Connection** banaatii moodeela **Voice** ykn **Live audio + video** filadhaa. Furtuu Google AI Studio waliin Gemini 4 Live filannoo jalqabaa dha. OpenDive seensa ChatGPT kan Codex beekuu danda’a. **Continue → Check all permissions** filadhaa. Mac irratti **Accessibility** fi **Screen Recording** hayyamaa, yoo gaafatamtan deebisaa banaa. Sagaleef **Microphone** hayyamaa. Windows foddaawwan hayyama bulchaa qaban hin to’atu. Linux meeshaalee deeskitooppii sakatta’a.
3. **Start listening** ykn **Use text only** filadhaa. Moodeela barreeffamaaf **Save changes** tuqaa. Dhiyeessaa fi moodeelli bakka galmee jala mul’atu. <kbd>Ctrl</kbd> + <kbd>Space</kbd> ykn **Show OpenDive** fayyadamuun barruu banaa. Hojii irratti barruun ni dhokata. Yoo furtuun gabaabaan walitti bu’e **Preferences** ilaalaa.

Mac irratti **Settings → Permissions → Microphone → Allow** filadhaa. Hayyamni yoo didame, macOS keessatti **Privacy & Security → Microphone** jalatti OpenDive hayyamaa. Sagantaa guutummaatti cufaa deebisaa banaa.

### Afaan keessan fayyadamaa

**Settings → Connection → Language** banaa. Afaan jijjiiruuf **Automatic** filadhaa ykn Afaan Oromoo filadhaa. Moodeela Afaan Oromoo hubatuun `Iskiriinii irratti maaltu mul’ata?` yaalaa. Ajajoonni armaan gadii moodeela malee hojjetu.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Ajajoota kompiitaraa

| Ajaja | Bu’aa |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Sagantaa jiru bana. |
| `scroll down` · `scroll up 400` | Bakka xiyyi jiru irratti iskiriinii siqsa. |
| `click` | Bakka xiyyi jiru cuqaasa. Enter tuquun ergaa. |
| `type Hello` | Sagantaa hojii irra jiru keessatti “Hello” barreessa. |
| `press primary+a` | Mac irratti Command+A, Windows fi Linux irratti Ctrl+A erga. |
| `label Akkam` · `label Look here` | Barreeffama yeroo gabaabaa agarsiisa. |
| `screenshot` | Qabiyyee kilipboordii fakkii iskiriiniitiin bakka buusa. |
| `record 3` | WebM sagalee hin qabne Movies ykn Videos keessatti ol kaa’a. Sekondii 1–15 filadhaa. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Qoodinsa dhaabuuf barruu ykn bakka mallattoolee sirnaa keessaa **Stop** tuqaa. Furtuun gabaabaan yoo hojjete, <kbd>Esc</kbd> hojii dhaaba. Sekondii tokko keessatti irra deebi’anii tuquun barruu dhoksa. Hyprland irratti [Super + Alt + Esc](../../packaging/omarchy/opendive.lua) qindeessaa ykn `opendive --stop` kaasaa. Gocha raawwatame duubatti hin deebisu.

## OpenDive · ▶

| [**Amazon · OpenDive · 28 s**](https://elreco.github.io/opendive/#demo) · [MP4](https://elreco.github.io/opendive/demo/orders.mp4) | [**OpenDive Sessions · 16 s**](https://elreco.github.io/opendive/#mix) · [MP4](https://elreco.github.io/opendive/demo/mix.mp4) |
| --- | --- |
| [![Amazon · OpenDive](../demo/orders-preview.jpg)](https://elreco.github.io/opendive/#demo) | [![OpenDive Sessions](../demo/mix-preview.jpg)](https://elreco.github.io/opendive/#mix) |

### Foddaawwan OpenDive

| Ajaja | Voice |
| --- | --- |
| ![Ajaja](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |
| ![Change request](../screenshots/steer.png) | ![Simulate actions](../screenshots/simulation.png) |

[Session activity](../screenshots/activity.png) · [OpenDive 1.9.11](https://github.com/elreco/opendive/releases/tag/v1.9.11) · [Microsoft Store](https://apps.microsoft.com/detail/9PC95D0GF9H9)

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="compare"></a>

## Walbira qabuu OpenDive fi OpenAI Skydive

| | OpenDive | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Buufadhaa | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Walqunnamtii filadhaa | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Baasii](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**ChatGPT na barbaachisaa?** Lakki. Ajajoonni saganticha keessa jiran herrega malee ni hojjetu. Tajaajilli duumessaa kaffaltii dabalataa gaafachuu danda’a.

**Intarneetii malee sagaleedhaan ajajuu nan danda’aa?** Eeyyee. Moodeela suuraa hubatuufi Whisper afaanota hedduu deeggaru buufadhu. Lamaanuu kompiitara kee irratti hojjechiisiitii tajaajila duumessaa Ollama dhaamsi. [Moodeelota kompiitaraa](#local)

**OpenDive maal gaafachuu nan danda’a?** “Qabduu maayikiroofonii dhaamsitu natti agarsiisi.”

[OpenDive vs. OpenAI Skydive (English)](../../README.md#opendive-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Walqunnamtii filadhaa

| Walqunnamtii | Hojii fi wanta barbaachisu |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | **Sign in** filadhaa ykn `codex login` kaasaa. Sagalee fi fakkii erga yeroo gabaabaa callistanii booda erga. Moodeela deeggaru irratti **Fast** fi **Ultrafast** yeroo eegumsaa 360 irraa 260 ms godhu, qooda Codex dabalataa fayyadamuu danda’u. Gaaffiin kufe kaffaltii APItti ofumaan hin ce’u. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | Yeroo dhaggeeffatu sagalee fi iskiriinii jalqabaa erga. `gemini-4-live` furtuu Google waliin ykn `google/gemini-3.8-live` furtuu OpenRouter hayyama realtime (alpha) waliin fayyadamaa. Barreeffama qofaan fakkiin yeroo barbaachisu ergamee deema. |
| OpenAI API · Realtime | Furtuu OpenAI API addaa kan Realtime hayyamame fayyadamaa. Filannoon jalqabaa `gpt-realtime-2.1` dha. Ajaja gabaabaaf mini yaalaa. Yeroo dubbachuu jalqabdan fakkii erga, iskiriiniin yoo jijjiirame kan biraa erga. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Furtuu gateway galchaa, `google/gemini-4-neon-fast`, moodeela fakkii fi meeshaa fudhatu, ykn ID `provider/model` filadhaa. Fast gatii olaanaa qaba. Whisper sagalee kompiitara irratti barreessa. Vercel fi dhiyeessaan moodeelaa barreeffama fi fakkii barbaachisu argatu. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | Yoo jiraate `google/gemini-4-neon` jalqabatti filata. Moodeela fakkii fi meeshaalee fudhatu filadhaa. **Voice** kutaa sagalee fudhata. OpenRouter fi dhiyeessaan moodeelaa gaaffii argatu. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Furtuu **Settings → Connection** keessatti galchaa ykn dura jijjiiramaa sirnaa fayyadamaa. Walqunnamtiin OpenRouter lamaan furtuu tokko fayyadamu. Dhiyeessaa jijjiiruun dhaggeeffannaa ofumaan cufa. [Ollama](https://ollama.com/download) irratti duumessa cufaa, `ollama pull qwen3-vl:2b-instruct` kaasaa, moodeela `127.0.0.1:11434` irratti filadhaa. [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) Mac ykn Windows irratti Qwen4 fakkaatu fe’aa, qoodinsa neetworkii cufaa, API `127.0.0.1:8080` irratti dhiisaa, **Refresh** tuqaa.

<a id="local"></a>

## Moodeelota kompiitaraa

Moodeelota buufattanii booda interneetii malee ni hojjetu. Ollama, Studio ykn Vercel irratti sagaleef Whisper koodii Studio keessaa fayyadamaa. Node.js 22.18+ ykn 24, CMake, C++, curl fi tar barbaachisu. Fe’iinsi `base` afaanota hedduu qabu (148 MB) buusa. 488 MB filachuuf fe’iinsa irratti `--small` dabalaa. Sarvarii banaa dhiisaa, **Refresh** tuquun **Whisper ready** mirkaneeffadhaa. Ajajni gabaabaan sirriitti beekame moodeela fakkii hin waamu. Whisper afaan keessan yoo hin qabne, barreessaa ykn moodeela sagalee afaanicha hubatu filadhaa.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** sarvarii MiniCPM-o 4.5 kompiitara keessan irratti fayyadama (gara 6.8 GB). Callistanii illee sekondii tokkoon tokkoon sagalee fi fakkii fudhata, barreeffamaan deebisa. Sagaleedhaan cuqaasuu fi barreessuuf moodeela fakkii fi Whisper fayyadamaa. Ajajoota itti aanan galmee Studio keessaa kaasaa.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Iccitii

Gemini Live fi MiniCPM Live callistanii illee maayikiroofonii fi iskiriinii jalqabaa qoodu. MiniCPM kompiitara keessa hojjeta, yeroo addaan citu faayila yeroodhaa dhiisuu danda’a. **Listen automatically on launch** yeroo banaa qoodinsa jalqaba. Foddaawwan iccitii cufaa, gocha hunda ilaalaa. Moodeelli bakka dogoggoraa filachuu ykn barruu fuulaa akka ajajaatti dubbisuu danda’a.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Saffisa deebii

Yaalii iskiriinii keessatti yeroo dubbii gidduutti duubni cuquliisa irraa gara diimaa jijjiirame. Deebiin saddeettanuu diimaa jedhan. Yeroon walqunnamtii fi xumura dubbii irraa hanga gaaffii gochaatti Gemini 4 Live irratti 0.83 fi 1.31 s, Gemini 3.8 Live OpenRouter irratti 3.47 fi 1.16 s ture. Cuqaasni hin lakkaa’amne. Gemini [sekondiitti fakkii tokko](https://aistudio.google.com/docs/live-api/capabilities#sending-video) erga. Yaaliin [Skydive](https://learn.chatgpt.com/docs/features/skydive) jijjiirama arguu fi cuqaasuu safara.

M3 Max 48 GB irratti Whisper qophaa’e sagalee dhumaa irraa hanga ajaja siqsuutti 369 ms, irra deebi’uun 309 ms fudhate. Fakkiin hin barbaachisne. Yaalii `label` 20 keessatti giddu galeessi 7.7 ms ture. Gabateen moodeela tokkoof yaalii torba, fakkii yaadannoo keessaa hanga mallattoo mirkaneessuutti qabata. MiniCPM yaalii ja’a keessaa ja’aan halluu haaraa adda baase, giddu galeessaan 1.31 s. Yaalii biraa keessatti Memory Saver faayidaa yaadannoo 11.47 irraa 9.89 GiBtti gadi buuse.

| Moodeela fakkii | Yeroo giddu galeessaa | Mallattoo sirrii |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[OpenDive](https://elreco.github.io/opendive/inside-opendive/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Baasii

OpenDive bilisa. Ajajootaa fi moodeelota kompiitaraa irratti kaffaltiin API hin jiru. ChatGPT qooda Codex fayyadama. Tilmaamni USD sa’atti ajaja 30 kan sekondii ja’aa, ajajatti gocha fi hordoffii tokko, ajaja sadiitti yeroo hojii haaraa lakkaa’a. Sararoonni Gemini Live yeroo itti qoodan irratti garaagarummaa qabu.

| Walqunnamtii | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Rakkoo furuu

Tarreen duwwaa yoo ta’e sarvarii kaasaa **Refresh** tuqaa. **Text only** yoo mul’ate Whisper fi hayyama maayikiroofonii mirkaneeffadhaa. Mac irratti hayyama booda deebisaa banaa. Linux irratti meeshaalee fi bakka mallattoolee ilaalaa, furtuu ol kaa’uuf Secret Service ykn KWallet banaa. Cuqaasni yoo dogoggore dhaabaa. MiniCPM yoo hin fe’amne moodeelota gurguddoo biroo yaadannoo keessaa baasaa.

<a id="build-from-source"></a>

## Koodii madda irraa ijaaruu

Sagantaan, yaalii fi paakeejjiin Codex keessatti [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) dhaan hojjetaman.

Node.js 24 fi npm fayyadamaa. Linux irratti dura [meeshaalee deeskitooppii](../linux.md) fe’aa.

```sh
git clone https://github.com/elreco/opendive.git
cd opendive
npm ci
npm run driver
npm start
```

Qorannoo interneetii malee fi bifa koodiif `npm run check`, yaalii iskiriiniif `npm run smoke`, moodeela kompiitaraaf `npm run test:local -- ollama` fayyadamaa. `npm run pack` fi `npm run dist -- --publish never` paakeejjii ijaaru. `npm run test:gemini` baasii API fiduu danda’a.

## Gumaacha fi hayyama

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/elreco/opendive/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

OpenDive pirojektii mataa isaa hayyama MIT jalatti jiru. Fayyadamuu, jijjiiruu ykn koppii keessan tolchuu dandeessu. Herregni OpenDive ykn sarvariin dhuunfaa hin barbaachisu. Tajaajiltoonni fi moodeelonni biroon seera mataa isaanii qabu. Mirga garagalchuu 2026 Saad Kamal fi gumaachitoota OpenDive.
