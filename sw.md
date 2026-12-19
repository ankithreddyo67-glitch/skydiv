[← Lugha](README.md) · Kiswahili · [English](../../README.md)

# OpenDive — Mbadala bora wa OpenAI Skydive wenye msimbo huria

<p align="center">
  <a href="https://elreco.github.io/opendive/"><img src="../banner.png" width="600" alt="OpenDive"></a>
</p>

**OpenDive ni msaidizi wa AI wa bila malipo kwa macOS, Windows na Linux.** Mwombe kwa sauti au maandishi afungue programu, abofye vitufe na aandike kwenye madirisha tofauti. Tumia [ChatGPT](#connections) kupitia Codex au chagua [Gemini Live](#connections). Tumia [Ollama](#local) na [Whisper](#local) kufanya kazi bila intaneti.

**[Pakua](#download)** · [Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo) · [Anza kutumia OpenDive](#quick-start) · [Ulinganisho wa OpenDive na OpenAI Skydive](#compare)

<p align="center">
  <a href="https://elreco.github.io/opendive/#demo"><img src="../demo/opendive.gif" width="640" alt="Amazon · OpenDive · 28 s"></a>
</p>

[▶ Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo)  ·  [♫ OpenDive Sessions · 16 s](https://elreco.github.io/opendive/#mix)

[Amri za ndani](#commands) · [Chagua muunganisho](#connections) · [Endesha modeli ndani ya kompyuta](#local) · [OpenDive hujibu kwa kasi gani?](#latency) · [Gharama](#costs) · [Jenga kutoka kwenye msimbo chanzo](#build-from-source)

<a id="download"></a>

## Pakua

[↓ OpenDive · Windows / macOS / Linux](https://elreco.github.io/opendive/download/) · [GitHub · ZIP](https://github.com/elreco/opendive/archive/refs/heads/main.zip) · [Jenga kutoka kwenye msimbo chanzo](#build-from-source) · [Linux / Omarchy](../linux.md)

Katika hali ya kawaida, [Cua Driver](../cua-driver.md) pekee hufungua programu na kudhibiti kipanya na kibodi.

[X11](../linux.md) · [Omarchy / Hyprland](../linux.md#3-set-up-shortcuts-on-omarchy) · [niri / Sway](../linux.md#niri-and-sway)

[GNOME / Wayland · Jenga kutoka kwenye msimbo chanzo](../linux.md#gnome-on-wayland)

**Windows** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Angalia masasisho katika **Settings → Preferences → Check for Updates** au kwenye trei ya mfumo. Ukiamua, washa **Check GitHub daily for updates**. Mac na Linux AppImage zinaweza kusakinisha sasisho ndani ya programu. Sasisha kifurushi cha tar.gz mwenyewe.

<a id="quick-start"></a>

## Anza kutumia OpenDive

1. Kuijaribu bila akaunti, chagua **Skip for now**, andika `label Habari` kisha bonyeza <kbd>Enter</kbd>. Utaona “Habari”. Andika `open downloads` ili kufungua folda ya vipakuliwa.
2. Kwa sauti au maswali kuhusu skrini, fungua **Settings → Connection**. Tafuta modeli yenye alama ya **Voice** au **Live audio + video**. Ukiwa na ufunguo wa Google AI Studio, Gemini 4 Live ndiyo chaguo la kwanza. OpenDive pia inaweza kugundua muunganisho uliowekwa awali au kuingia kwa ChatGPT kupitia Codex. Chagua **Continue → Check all permissions**. Kwenye Mac, ruhusu **Accessibility** na **Screen Recording**, kisha fungua tena programu ikiombwa. Ruhusu **Microphone** kwa sauti. Windows haiwezi kudhibiti madirisha yenye ruhusa za msimamizi. Linux hukagua zana za eneo-kazi.
3. Chagua **Start listening** au **Use text only**. Kwa modeli ya maandishi, tumia **Save changes**. Jina la mtoa huduma na modeli huonekana chini ya sehemu ya kuandika. Fungua upau kwa <kbd>Ctrl</kbd> + <kbd>Space</kbd> au **Show OpenDive** kwenye trei ya mfumo. Upau hujificha kazi inapoendelea. Angalia **Preferences** ikiwa njia hiyo ya mkato inatumiwa na programu nyingine.

Kwenye Mac, chagua **Settings → Permissions → Microphone → Allow**. Ikiwa ruhusa ilikataliwa, ruhusu OpenDive katika **Privacy & Security → Microphone** ya macOS, funga programu kabisa kisha uifungue tena.

### Tumia lugha yako

Fungua **Settings → Connection → Language**. Acha **Automatic** ili kubadili lugha, au chagua Kiswahili kwa amri fupi za sauti na majibu. Andika `Sogeza ukurasa chini` ili kusogeza skrini bila modeli. Maombi changamano yanahitaji modeli inayoelewa Kiswahili.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Amri za ndani

| Amri | Matokeo |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Hufungua programu inayopatikana. |
| `scroll down` · `scroll up 400` | Husogeza eneo lililo chini ya kielekezi. |
| `click` | Hubofya mahali kielekezi kilipo. Tuma kwa Enter. |
| `type Hello` | Huandika “Hello” katika programu inayotumika. |
| `press primary+a` | Hutuma Command+A kwenye Mac au Ctrl+A kwenye Windows na Linux. |
| `label Habari` · `label Look here` | Huonyesha maandishi ya muda mfupi. |
| `screenshot` | Hubadilisha yaliyomo kwenye ubao wa kunakili kuwa picha ya skrini. |
| `record 3` | Huhifadhi WebM isiyo na sauti katika Movies au Videos. Chagua sekunde 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Kabla ya kuandika amri za ndani, bonyeza **Stop** kwenye upau au trei ili kukatisha mtiririko unaoendelea. <kbd>Esc</kbd> husimamisha kazi ikiwa njia za mkato za mfumo zinafanya kazi. Ukiibonyeza tena ndani ya sekunde moja, upau hujificha. Kwenye Hyprland tumia [Super + Alt + Esc](../../packaging/omarchy/opendive.lua) au `opendive --stop`. Kubofya au kuandika kulikokwisha kufanyika hakuwezi kutenguliwa kwa **Stop**.

## OpenDive · ▶

| [**Amazon · OpenDive · 28 s**](https://elreco.github.io/opendive/#demo) · [MP4](https://elreco.github.io/opendive/demo/orders.mp4) | [**OpenDive Sessions · 16 s**](https://elreco.github.io/opendive/#mix) · [MP4](https://elreco.github.io/opendive/demo/mix.mp4) |
| --- | --- |
| [![Amazon · OpenDive](../demo/orders-preview.jpg)](https://elreco.github.io/opendive/#demo) | [![OpenDive Sessions](../demo/mix-preview.jpg)](https://elreco.github.io/opendive/#mix) |

### Madirisha ya OpenDive

| Amri | Voice |
| --- | --- |
| ![Amri](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |
| ![Change request](../screenshots/steer.png) | ![Simulate actions](../screenshots/simulation.png) |

[Session activity](../screenshots/activity.png) · [OpenDive 1.9.11](https://github.com/elreco/opendive/releases/tag/v1.9.11) · [Microsoft Store](https://apps.microsoft.com/detail/9PC95D0GF9H9)

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="compare"></a>

## Ulinganisho wa OpenDive na OpenAI Skydive

| | OpenDive | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Pakua | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Chagua muunganisho | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Gharama](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Je, ninahitaji ChatGPT?** Hapana. Amri zilizojumuishwa kwenye programu hufanya kazi bila akaunti. Huduma za wingu zinaweza kutoza ada za ziada.

**Je, ninaweza kutoa amri kwa sauti bila intaneti?** Ndiyo. Pakua modeli inayoweza kuelewa picha na toleo la Whisper linalotumia lugha nyingi. Endesha zote mbili kwenye kompyuta yako na uzime huduma za wingu za Ollama. [Endesha modeli ndani ya kompyuta](#local)

**Ninaweza kuiomba OpenDive ifanye nini?** “Nionyeshe kitufe cha kunyamazisha maikrofoni.”

[OpenDive vs. OpenAI Skydive (English)](../../README.md#opendive-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Chagua muunganisho

| Muunganisho | Jinsi unavyofanya kazi |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | Chagua **Sign in** au tumia `codex login`. Unapotulia, klipu ya sauti na picha ya skrini hutumwa. Kwa modeli zinazotumia mipangilio hiyo, **Fast** na **Ultrafast** hupunguza muda wa kutambua mwisho wa amri kutoka ms 360 hadi 260 na huweza kutumia sehemu kubwa zaidi ya mgao wa Codex. Ombi likishindwa halihamii kwenye API inayotozwa. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | Hutuma sauti na skrini kuu wakati wa kusikiliza. Chagua `gemini-4-live` kwa ufunguo wa Google au `google/gemini-3.8-live` kwa ufunguo wa OpenRouter wenye ufikiaji wa realtime (alfa). Katika hali ya maandishi, picha hutumwa inapohitajika. |
| OpenAI API · Realtime | Tumia ufunguo tofauti wa OpenAI API wenye ufikiaji wa Realtime. Chaguo la kwanza ni `gpt-realtime-2.1`. Jaribu modeli ya mini kwa amri fupi. Sauti hutumwa wakati wa kusikiliza, pamoja na picha mwanzoni mwa usemi na picha mpya ikiwa skrini imebadilika kabla ya kupumzika. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Weka ufunguo wa gateway na uchague `google/gemini-4-neon-fast`, modeli inayokubali picha na miito ya zana, au kitambulisho cha `provider/model`. Kiwango cha Fast kina bei ya juu. Whisper huchakata sauti ndani ya kompyuta. Vercel na mtoa modeli hupokea maandishi na picha zinazohitajika. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | Chaguo la kwanza ni `google/gemini-4-neon` ikiwa linapatikana. Chagua modeli inayotumia picha na zana. Modeli iliyoandikwa **Voice** inaweza kupokea klipu ya sauti. Ombi huenda kwa OpenRouter na kwa mtoa huduma wa modeli. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Ingiza funguo kwenye **Settings → Connection** au weka thamani inayofaa katika mazingira kabla ya kuanzisha programu. Miunganisho yote miwili ya OpenRouter hutumia ufunguo mmoja. Ukibadilisha mtoa huduma, kusikiliza kiotomatiki huzimwa. Kwa [Ollama](https://ollama.com/download), zima huduma za wingu, endesha `ollama pull qwen3-vl:2b-instruct`, kisha chagua **Ollama** na modeli iliyosakinishwa kwenye `127.0.0.1:11434`. Kwa [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) kwenye Mac au Windows, pakia modeli ya picha kama Qwen4, zima kushiriki kwenye mtandao, acha API kwenye `127.0.0.1:8080` na bonyeza **Refresh** kwenye OpenDive.

<a id="local"></a>

## Endesha modeli ndani ya kompyuta

Baada ya kupakua modeli, njia za ndani zinaweza kufanya kazi bila intaneti. Kwa sauti kupitia Ollama, Studio au Vercel, tumia Whisper kutoka kwenye msimbo wa Studio. Inahitaji Node.js 22.18+ au 24, CMake, zana za C++, curl na tar. Usakinishaji hupakua `base` ya lugha nyingi (MB 148). Kwa modeli ya MB 488, ongeza `--small` kwenye amri ya usakinishaji. Acha seva ifanye kazi, bonyeza **Refresh** na uangalie **Whisper ready**. Maneno yanapolingana na amri ya ndani, hakuna ombi kwa modeli ya picha. Ikiwa Whisper haitambui lugha uliyochagua, tumia maandishi au modeli ya sauti inayoielewa.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** hutumia seva ya ndani ya MiniCPM-o 4.5 (takriban GB 6.8 za modeli). Hupokea sauti na picha moja kila sekunde, hata ukiwa kimya, na hujibu kwa maandishi. Kwa kubofya au kuandika kwa sauti, tumia modeli ya picha na Whisper. Endesha amri hizi kwenye folda ya Studio, chagua **MiniCPM Live** na uliza rangi ya kitufe huku ukibadilisha madirisha.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Faragha

Gemini Live na MiniCPM Live zinaendelea kushiriki skrini kuu na sauti hata wakati wa ukimya. MiniCPM huchakata ndani ya kompyuta na inaweza kuacha faili za muda ikikatizwa. **Listen automatically on launch** ikiwashwa, kushiriki huanza unapofungua programu. Funga madirisha ya faragha na fuatilia kila tendo. Modeli inaweza kuchagua lengo lisilofaa au kutafsiri maandishi ya ukurasa kama maagizo. Njia za ndani hazihamii kwa mtoa huduma wa wingu zenyewe.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## OpenDive hujibu kwa kasi gani?

Katika jaribio la eneo-kazi lililoigizwa, mandharinyuma yalibadilika kutoka bluu hadi nyekundu sauti ilipokuwa ikicheza. Majibu yote manane yalitaja nyekundu. Muda wa kati wa kuunganisha na muda kutoka mwisho wa sauti hadi ombi la kwanza la tendo ulikuwa sekunde 0.83 na 1.31 kwa Gemini 4 Live ya Google, au 3.47 na 1.16 kwa Gemini 3.8 Live ya OpenRouter. Muda wa kubofya haukujumuishwa. Gemini Live ina kikomo cha [picha moja kwa sekunde](https://aistudio.google.com/docs/live-api/capabilities#sending-video). [Skydive](https://learn.chatgpt.com/docs/features/skydive) hutazama na kusikiliza wakati ikitenda. Kipimo cha OpenAI kinahusisha kuona badiliko na kubofya.

Kwenye M3 Max yenye GB 48 za kumbukumbu, Whisper iliyo tayari ilifikisha amri ya kusogeza kwenye mfumo baada ya ms 369, na ms 309 iliporudiwa, kutoka mwisho wa sauti. Hakukuwa na picha ya skrini. Amri ya `label` ilikuwa na muda wa kati wa ms 7.7 katika majaribio 20 upau ukiwa wazi. Jedwali linajumuisha majaribio saba kwa kila modeli, kuanzia na picha kwenye kumbukumbu hadi uhakiki wa alama. MiniCPM ilitaja rangi mpya mara sita kati ya sita kwa muda wa kati wa sekunde 1.31. Katika kikao tofauti, Memory Saver ilipunguza kilele cha kumbukumbu kutoka GiB 11.47 hadi 9.89.

| Modeli ya picha | Muda wa kati | Alama zilizolenga |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[OpenDive](https://elreco.github.io/opendive/inside-opendive/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Gharama

OpenDive ni bure. Amri na modeli za ndani hazina ada za API. ChatGPT hutumia mgao wa Codex. Makadirio ya USD yanatumia amri 30 za sekunde sita kwa saa, tendo moja na ufuatiliaji kwa kila amri, na kikao kipya baada ya amri tatu. Safu mbili za Gemini Live zina idadi sawa ya amri, lakini muda tofauti wa kushiriki. Gharama halisi hutegemea matumizi.

| Muunganisho | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Utatuzi wa matatizo

Orodha ikiwa tupu, washa seva yako na bonyeza **Refresh**. Ukiona **Text only**, kagua Whisper na ruhusa ya **Microphone**. Fungua tena OpenDive baada ya kubadili ruhusa kwenye Mac. Kwenye Linux, kagua zana za eneo-kazi, usaidizi wa trei na Secret Service au KWallet kwa kuhifadhi funguo. Simamisha kazi ikiwa kibofyo hakilengi. MiniCPM ikikwama kupakia, ondoa modeli nyingine kubwa kutoka kwenye kumbukumbu.

<a id="build-from-source"></a>

## Jenga kutoka kwenye msimbo chanzo

Programu, majaribio na vifurushi vilitengenezwa kwa [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) katika Codex.

Tumia Node.js 24 na npm. Kwenye Linux, sakinisha [zana za eneo-kazi](../linux.md) kwanza.

```sh
git clone https://github.com/elreco/opendive.git
cd opendive
npm ci
npm run driver
npm start
```

Tumia `npm run check` kukagua umbizo na kuendesha majaribio bila intaneti, `npm run smoke` kwa jaribio la picha lililotengwa, na `npm run test:local -- ollama` kwa modeli ya ndani. `npm run pack` hutengeneza programu isiyobanwa, na `npm run dist -- --publish never` hujenga vifurushi. `npm run test:gemini` inaweza kugharimu ada ya API.

## Michango na leseni

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/elreco/opendive/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

OpenDive ni mradi huru chini ya leseni ya MIT. Unaweza kuitumia, kuibadilisha na kutengeneza nakala yako. Akaunti ya OpenDive wala seva binafsi haihitajiki. Huduma na modeli za wahusika wengine zina masharti yao. Hakimiliki 2026 Saad Kamal na wachangiaji wa OpenDive.
