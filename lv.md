[← Valodas](README.md) · Latviešu · [English](../../README.md)

# OpenDive — Labākā atvērtā pirmkoda alternatīva OpenAI Skydive

<p align="center">
  <a href="https://elreco.github.io/opendive/"><img src="../banner.png" width="600" alt="OpenDive"></a>
</p>

**OpenDive ir bezmaksas mākslīgā intelekta palīgs macOS, Windows un Linux datoriem.** Ar balsi vai tekstu lūdziet atvērt lietotnes, noklikšķināt uz pogām vai ievadīt tekstu dažādos logos. Izmantojiet [ChatGPT](#models) ar Codex starpniecību vai izvēlieties [Gemini Live](#models). Bezsaistē izmantojiet [Ollama](#local) un [Whisper](#local).

**[Lejupielāde](#install)** · [Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo) · [Pirmie soļi](#start) · [OpenDive un OpenAI Skydive salīdzinājums](#compare)

<p align="center">
  <a href="https://elreco.github.io/opendive/#demo"><img src="../demo/opendive.gif" width="640" alt="Amazon · OpenDive · 28 s"></a>
</p>

[▶ Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo)  ·  [♫ OpenDive Sessions · 16 s](https://elreco.github.io/opendive/#mix)

[Vietējās komandas](#commands) · [Savienojumi un modeļi](#models) · [Darbs bezsaistē](#local) · [Cik ātri reaģē OpenDive?](#latency) · [Izmaksas](#cost) · [Palaišana no pirmkoda](#build-from-source)

<a id="install"></a>

## Lejupielāde

[↓ OpenDive · Windows / macOS / Linux](https://elreco.github.io/opendive/download/) · [GitHub · ZIP](https://github.com/elreco/opendive/archive/refs/heads/main.zip) · [Palaišana no pirmkoda](#build-from-source) · [Linux / Omarchy](../linux.md)

Standarta režīmā tikai [Cua Driver](../cua-driver.md) palaiž lietotnes un vada peli un tastatūru.

[X11](../linux.md) · [Omarchy / Hyprland](../linux.md#3-set-up-shortcuts-on-omarchy) · [niri / Sway](../linux.md#niri-and-sway)

[GNOME / Wayland · Palaišana no pirmkoda](../linux.md#gnome-on-wayland)

Windows, Mac un Linux AppImage versijā izvēlieties **Check for Updates** sistēmas teknē vai sadaļā **Settings → Preferences**. Pēc izvēles pārbaudi GitHub var veikt ik dienu. Arhīvs tar.gz jāatjaunina manuāli.

**Windows** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Mac datorā izvēlieties **Settings → Permissions → Microphone → Allow**. Ja iepriekš atteicāt piekļuvi, ieslēdziet OpenDive sadaļā **Privacy & Security → Microphone**, aizveriet un atkal atveriet lietotni.

## OpenDive · ▶

| [**Amazon · OpenDive · 28 s**](https://elreco.github.io/opendive/#demo) · [MP4](https://elreco.github.io/opendive/demo/orders.mp4) | [**OpenDive Sessions · 16 s**](https://elreco.github.io/opendive/#mix) · [MP4](https://elreco.github.io/opendive/demo/mix.mp4) |
| --- | --- |
| [![Amazon · OpenDive](../demo/orders-preview.jpg)](https://elreco.github.io/opendive/#demo) | [![OpenDive Sessions](../demo/mix-preview.jpg)](https://elreco.github.io/opendive/#mix) |

<a id="start"></a>

## Pirmie soļi

Lai izmēģinātu bez konta, izvēlieties **Skip for now**, ierakstiet `label Sveiki` un nospiediet <kbd>Enter</kbd>. Ekrānā īslaicīgi parādīsies sveiciens. Lai atvērtu lejupielāžu mapi, ierakstiet `open downloads`.

1. **Settings → Connection**. Ja ir Google AI Studio atslēga, pirmā izvēle ir Gemini 4 Live. OpenDive atpazīst arī ChatGPT sesiju programmā Codex. Balss vadībai meklējiet **Voice** vai **Live audio + video**.
2. **Continue → Check all permissions**. Sadaļā **Permissions** pārbaudiet atļaujas **Desktop control** (Mac datorā **Accessibility**) un **Screen capture**. Atļauja **Microphone** vajadzīga tikai balss komandām. Mākoņpakalpojumu sniedzēji var saņemt ekrānuzņēmumus un mikrofona skaņu. Mac datorā pēc pieprasījuma palaidiet lietotni atkārtoti. Windows vidē nevar vadīt logus ar administratora tiesībām. Linux vidē OpenDive pārbauda nepieciešamos rīkus.
3. **Start listening** / **Use text only**. Izvēlieties balsi vai tekstu. Teksta modelim nospiediet **Save changes**. Pakalpojuma sniedzējs un modelis redzami zem ievades lauka.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Show OpenDive** · **Preferences**. Atveriet joslu ar īsinājumtaustiņiem vai sistēmas teknē. Darbības laikā josla paiet malā. Pārbaudiet īsinājumtaustiņus iestatījumos.

> [!IMPORTANT]
> Poga **Stop** beidz sesiju. Ja darbojas globālie īsinājumtaustiņi, divreiz nospiežot <kbd>Esc</kbd> vienas sekundes laikā, paslēpsiet arī joslu.
>
> Gemini Live un MiniCPM Live saņem mikrofona skaņu un galvenā ekrāna attēlu arī klusumā. MiniCPM tos apstrādā lokāli. Ar **Listen automatically on launch** kopīgošana sākas, atverot lietotni. Aizveriet privātos logus. [SECURITY.md](../../SECURITY.md)

### OpenDive latviešu valodā

Sadaļā **Settings → Connection → Language** izvēlieties latviešu valodu un izmēģiniet komandu `Ritini uz leju`. Runas atpazīšana ir atkarīga no modeļa. Valodu maiņai lietojiet **Automatic**. Runas atpazīšanai bezsaistē instalējiet Whisper daudzvalodu versiju. [Whisper](../benchmarks/whisper.md)

`Ritini uz leju` · `Ritini uz augšu` · `Atver kalkulatoru` · `Atver pārlūku`

| Komanda | Balss vadība |
| --- | --- |
| ![Komanda](../screenshots/command.png) | ![Balss vadība](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |
| ![Change request](../screenshots/steer.png) | ![Simulate actions](../screenshots/simulation.png) |

[Session activity](../screenshots/activity.png) · [OpenDive 1.9.11](https://github.com/elreco/opendive/releases/tag/v1.9.11) · [Microsoft Store](https://apps.microsoft.com/detail/9PC95D0GF9H9)

[Language](../screenshots/languages.png) · [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

<a id="commands"></a>

## Vietējās komandas

Vispirms pārtrauciet kopīgošanu ar **Stop**. Ievadiet pa vienai komandai. Atpazītās komandas izpilda lokāli, citas var pārsūtīt izvēlētajam pakalpojuma sniedzējam.

| Komanda | Rezultāts |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Atver kalkulatoru, failu pārvaldnieku vai pārlūku. |
| `scroll down` · `scroll up 400` | Ritina saturu zem peles rādītāja. |
| `click` · `type Hello` | Noklikšķina rādītāja vietā vai aktīvajā logā ieraksta “Hello”. |
| `press primary+a` | Atlasa visu ar ⌘A vai Ctrl+A. |
| `label Look here` | Īslaicīgi parāda uzrakstu. |
| `screenshot` | Aizstāj starpliktuves saturu ar ekrānuzņēmumu. |
| `record 3` | Saglabā 1–15 sekunžu WebM video bez skaņas mapē Videos vai Movies. |

Izmēģiniet arī šīs komandas angļu valodā. [`open downloads` · `next tab` · `zoom in` · `a little more`](../commands.md)

<a id="compare"></a>

## OpenDive un OpenAI Skydive salīdzinājums

| | OpenDive | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Lejupielāde | [macOS · Windows · Linux](#install) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Savienojumi un modeļi | [ChatGPT · Gemini Live · OpenRouter](#models) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Izmaksas](#cost) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Vai vajadzīgs ChatGPT?** Nē. Iebūvētās komandas darbojas bez konta. Par mākoņpakalpojumiem var būt jāmaksā atsevišķi.

**Vai balss vadība darbojas bez interneta?** Jā. Lejupielādē modeli, kas saprot attēlus, un Whisper daudzvalodu versiju. Palaid abus savā datorā un izslēdz Ollama mākoņa funkcijas. [Darbs bezsaistē](#local)

**Ko varu lūgt OpenDive?** “Parādi mikrofona izslēgšanas pogu.”

[OpenDive vs. OpenAI Skydive (English)](../../README.md#opendive-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="models"></a>

## Savienojumi un modeļi

| **Settings → Connection** | Piekļuve un modelis | Darbība |
| --- | --- | --- |
| ChatGPT · Codex | [Codex CLI](https://developers.openai.com/codex/cli/) · `codex login` | Pēc pauzes nosūta audio fragmentu un ekrānuzņēmumu. Izmanto ChatGPT abonementa limitu. |
| Gemini Live · Google AI Studio | [Google AI Studio](https://aistudio.google.com/apikey) · `gemini-4-live` | Pārraida audio un attēlus. Teksta režīmā attēlus nosūta pēc vajadzības. |
| Gemini Live · OpenRouter | [OpenRouter](https://openrouter.ai/settings/keys) · `google/gemini-3.8-live` | Nepieciešama reāllaika piekļuve (alfa). |
| OpenAI API · Realtime | [OpenAI](https://platform.openai.com/api-keys) · `gpt-realtime-2.1` | Runas laikā pārraida skaņu un ekrānuzņēmumus. Maksa ir atsevišķa no ChatGPT. |
| Vercel AI Gateway | [Vercel](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) · `google/gemini-4-neon-fast` | Whisper apstrādā skaņu lokāli. Ja vajadzīgs modelis, nosūta atšifrējumu un ekrānuzņēmumu. Noklusējuma modelis ir dārgāks. |
| OpenRouter API | [OpenRouter](https://openrouter.ai/settings/keys) · `google/gemini-4-neon` | Izvēlieties modeli ar attēlu un rīku atbalstu. Skaņai meklējiet **Voice**. |
| [Ollama](https://ollama.com/download) | `127.0.0.1:11434` | Lokāls attēlu modelis, pēc izvēles ar Whisper. |
| [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) | `127.0.0.1:8080` | Izmanto Studio ielādēto attēlu modeli. |
| [MiniCPM Live](../local.md#minicpm-live) | `127.0.0.1:9060` | Lokāla skaņa un viens kadrs sekundē. Atbild tikai rakstiski. |

**ChatGPT**. GPT-6.3 Astra režīmos **Fast** un **Ultrafast** pauze komandas beigās samazinās no 360 līdz 260 ms. Tas var patērēt vairāk abonementa resursu. Ja runājat ar pauzēm, izvēlieties **Use Codex settings**.

Ievadiet atslēgu sadaļā **Settings** vai pirms palaišanas iestatiet vides mainīgo. `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY`, `OPENAI_API_KEY`.

<a id="local"></a>

## Darbs bezsaistē

**Ollama**. Izslēdziet mākoņa funkcijas, palaidiet Ollama un lejupielādējiet modeli. Tad izvēlieties to sadaļā **Settings → Connection**.

```sh
ollama pull qwen3-vl:2b-instruct
```

**MonstarX Studio**. Mac vai Windows vidē ielādējiet attēlu modeli, izslēdziet kopīgošanu tīklā un OpenDive nospiediet **Refresh**. Studio 0.6.0 attēliem izslēdziet **Memory Saver**. Jaunākā pirmkoda 10 GB profils atbalsta attēlus ar saderīgiem Qwen4 svariem. 5 GB profils ir tikai tekstam.

**Whisper**. Daudzvalodu modelim `base` (148 MB) vajag Node.js 24, CMake, C++ rīkus, curl un tar. Studio skriptus pārbaudīju Apple Silicon datorā. Palīgserveri vēl jāpārbauda operētājsistēmās Windows un Linux.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Atstājiet serveri ieslēgtu. Nospiediet **Refresh** un pārbaudiet, vai redzams **Whisper ready**. Atpazīstot vietēju komandu, ekrānuzņēmums modelim netiek sūtīts. [Whisper](../local.md#add-voice-with-whisper)

**MiniCPM Live**. Studio mapē palaidiet MiniCPM-o 4.5 bez Whisper un otra modeļa. Tas atbild uz jautājumiem par ekrānu. Lai ar balsi klikšķinātu vai rakstītu, izvēlieties attēlu modeli ar Whisper.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [MiniCPM Live](../local.md#minicpm-live)

<a id="latency"></a>

## Cik ātri reaģē OpenDive?

Sintētiskas balss komandas laikā nomainīju zilo fonu pret sarkanu. Visos astoņos API izmēģinājumos, pa četriem katram modelim, tika atpazīta sarkanā krāsa. Otrais laiks ir mediāna no runas beigām līdz pirmajam darbības pieprasījumam pirms klikšķa.

| Gemini Live | Savienojums | Runas beigas → darbība |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 s | **1.31 s** |
| Gemini 3.8 Live · OpenRouter | 3.47 s | **1.16 s** |

[OpenAI Skydive](https://learn.chatgpt.com/docs/features/skydive) · Neatradu publisku OpenAI API visai šai sesijai. Gemini Live darbību laikā saņem skaņu un ne vairāk par vienu kadru sekundē. [Gemini Live](https://aistudio.google.com/docs/live-api/capabilities#sending-video)

M3 Max datorā ar 48 GB atmiņas un ielādētu Whisper no komandas “Scroll down” beigām līdz ritināšanas pieprasījumam pagāja 369 ms, otrajā reizē 309 ms. Ekrānuzņēmums nebija vajadzīgs. Septiņu vadīklu testā mērīju laiku no attēla atmiņā līdz atzīmes pārbaudei, ieskaitot kļūdas.

| Modelis | Mediāna | Trāpījumi |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14 s** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

**MiniCPM Live**. Atpazina visas sešas krāsas maiņas. Teksta atbildes mediāna bija 1,31 s. Citā sesijā Memory Saver samazināja atmiņas patēriņa maksimumu no 11,47 līdz 9,89 GiB.

[Arhitektūra](https://elreco.github.io/opendive/inside-opendive/) · [Metodika](../latency.md) · [Dati](../benchmarks/)

<a id="cost"></a>

## Izmaksas

Lietotne ir bezmaksas. Vietējām komandām un modeļiem nav API maksas. Aprēķinā izmantoju 30 komandas stundā pa sešām sekundēm, vienu darbību un papildu pieprasījumu katrai komandai un jaunu sesiju ik pēc trim komandām.

| API · USD | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

Abās Gemini Live rindās atšķiras tikai ekrāna un mikrofona kopīgošanas ilgums. [Tarifi un pieņēmumi](../costs.md)

## Problēmu novēršana

- Ja josla nav redzama, izvēlieties **Show OpenDive** un pārbaudiet saīsni. Hyprland vidē iestatiet arī `opendive --stop`.
- Ja klikšķi nedarbojas, izmēģiniet parastu logu un pārbaudiet **Permissions**. Mac datorā pēc atļaujas piešķiršanas palaidiet lietotni no jauna.
- Ja saraksts ir tukšs, palaidiet serveri, ielādējiet attēlu modeli un nospiediet **Refresh**.
- Ja darbojas tikai teksts, pārbaudiet modeļa valodu atbalstu un **Microphone**. Latviešu valodai izmantojiet Whisper modeli `base`, nevis `base.en`.

<a id="build-from-source"></a>

## Palaišana no pirmkoda

Lietotne, testi un pakotnes veidotas programmā Codex ar [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra).

Izmantojiet Node.js 24 un npm. Linux vidē vispirms instalējiet darbvirsmas rīkus.

```sh
git clone https://github.com/elreco/opendive.git
cd opendive
npm ci
npm run driver
npm start
```

| Komanda | Rezultāts |
| --- | --- |
| `npm run check` | Pārbauda formatējumu un veic lokālos testus. |
| `npm run smoke` | Testē saskarni ar simulētiem datiem. |
| `npm run test:gemini` | Mēra API aizkavi. Var tikt piemērota maksa. [Gemini Live](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Testē modeli ar ekrānuzņēmumu paraugiem. [Ollama](../latency.md#local-models) |
| `npm run pack` · `npm run dist` | Izveido lietotnes mapi vai izplatīšanai paredzētās pakotnes. |

## Ieguldījums un licence

Ziņojot par kļūdu, norādiet operētājsistēmu, komandu un rezultātu. Izdzēsiet atslēgas un personas datus. [Ziņot par kļūdu](https://github.com/elreco/opendive/issues/new?template=bug.yml) · [CONTRIBUTING.md](../../CONTRIBUTING.md)

MIT licence ļauj lietot, mainīt un izplatīt savu OpenDive versiju. OpenDive konts nav nepieciešams. Ārējiem pakalpojumiem un modeļiem ir savi noteikumi. [MIT](../../LICENSE) · [Autori](../../demo/README.md#credits)
