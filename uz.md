[← Tillar](README.md) · O‘zbek · [English](../../README.md)

# OpenDive — OpenAI Skydive uchun eng yaxshi ochiq kodli muqobil

<p align="center">
  <a href="https://elreco.github.io/opendive/"><img src="../banner.png" width="600" alt="OpenDive"></a>
</p>

**OpenDive — macOS, Windows va Linux uchun bepul sun’iy intellekt yordamchisi.** Ovoz yoki matn orqali undan ilovalarni ochish, turli oynalarda tugmalarni bosish va matn kiritishni so‘rang. [ChatGPT](#connections)’dan Codex orqali foydalaning yoki [Gemini Live](#connections)’ni tanlang. Internetsiz ishlash uchun [Ollama](#local) va [Whisper](#local)’dan foydalaning.

**[Yuklab olish](#download)** · [Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo) · [Tez boshlash](#quick-start) · [OpenDive va OpenAI Skydive taqqoslanishi](#compare)

<p align="center">
  <a href="https://elreco.github.io/opendive/#demo"><img src="../demo/opendive.gif" width="640" alt="Amazon · OpenDive · 28 s"></a>
</p>

[▶ Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo)  ·  [♫ OpenDive Sessions · 16 s](https://elreco.github.io/opendive/#mix)

[Ulanish va model tanlash](#connections) · [Mahalliy ishga tushirish](#local) · [Javob tezligi](#latency) · [Xarajat](#costs) · [Manba kodidan yig‘ish](#build-from-source)

<a id="download"></a>

## Yuklab olish

[↓ OpenDive · Windows / macOS / Linux](https://elreco.github.io/opendive/download/) · [GitHub · ZIP](https://github.com/elreco/opendive/archive/refs/heads/main.zip) · [Manba kodidan yig‘ish](#build-from-source) · [Linux / Omarchy](../linux.md)

**Windows** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Yangilanishlarni **Settings → Preferences → Check for Updates** yoki tizim tepsisidan tekshiring. Xohlasangiz **Check GitHub daily for updates** ni yoqing. Mac va Linux AppImage’da yangilanish ilovadan o‘rnatiladi. `tar.gz` faylini qo‘lda yangilang.

Standart rejimda faqat [Cua Driver](../cua-driver.md) ilovalarni ochadi hamda sichqoncha va klaviaturani boshqaradi.

[X11](../linux.md) · [Omarchy / Hyprland](../linux.md#3-set-up-shortcuts-on-omarchy) · [niri / Sway](../linux.md#niri-and-sway)

[GNOME / Wayland · Manba kodidan yig‘ish](../linux.md#gnome-on-wayland)

## OpenDive · ▶

| [**Amazon · OpenDive · 28 s**](https://elreco.github.io/opendive/#demo) · [MP4](https://elreco.github.io/opendive/demo/orders.mp4) | [**OpenDive Sessions · 16 s**](https://elreco.github.io/opendive/#mix) · [MP4](https://elreco.github.io/opendive/demo/mix.mp4) |
| --- | --- |
| [![Amazon · OpenDive](../demo/orders-preview.jpg)](https://elreco.github.io/opendive/#demo) | [![OpenDive Sessions](../demo/mix-preview.jpg)](https://elreco.github.io/opendive/#mix) |

<a id="quick-start"></a>

## Tez boshlash

Hisobsiz sinash uchun **Skip for now** tugmasini bosing, `label Salom` yozing va <kbd>Enter</kbd> tugmasini bosing. Belgicha vaqtincha ko‘rinadi. Yuklamalar jildini ochish uchun `open downloads` deb yozing.

1. Ovozli boshqaruv yoki ekran bo‘yicha savollar uchun **Connection** bo‘limini oching. Google AI Studio kaliti bo‘lsa, **Gemini 4 Live** tanlanadi. OpenDive sozlangan xizmatni yoki Codex’dagi ChatGPT seansini ham aniqlaydi. Ovoz ishlatish uchun **Voice** yoki **Live audio + video** belgili modelni tanlang.
2. **Continue → Check all permissions** tugmasini bosing. Mac’da **Accessibility** va **Screen Recording** ruxsatini bering, so‘ralsa OpenDive’ni qayta oching. Windows administrator huquqida ochilgan oynalarni boshqara olmaydi. Linux’da ish stoli vositalari tekshiriladi. Ovoz uchun **Microphone** ruxsatini bering.
3. **Start listening** yoki **Use text only** tanlang. Matn modeli uchun **Save changes** tugmasini bosing. Model nomi yozuv maydoni ostida turadi. Uni **Settings → Connection** bo‘limida almashtirish mumkin. Panelni <kbd>Ctrl</kbd> + <kbd>Space</kbd> yoki tizim tepsisidagi **Show OpenDive** orqali oching. Ish paytida panel yo‘ldan chetga chiqadi. Klavishlar to‘qnashsa **Preferences** bo‘limini tekshiring.

Mac’da **Settings → Permissions → Microphone → Allow** ni tanlang. Avval ruxsat berilmagan bo‘lsa, macOS’dagi **Privacy & Security → Microphone** bo‘limida OpenDive’ga ruxsat bering, so‘ng ilovani to‘liq yopib qayta oching.

> [!IMPORTANT]
> Seansni panel yoki tepsidagi **Stop** tugmasi orqali tugating. Global tugmalar ishlasa, <kbd>Esc</kbd> vazifani to‘xtatadi, bir soniya ichida takror bosish panelni yashiradi. Hyprland’da <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> uchun `opendive --stop` buyrug‘ini biriktiring. **Gemini Live va MiniCPM Live sukut paytida ham mikrofon va asosiy ekranni uzatadi.** MiniCPM ma’lumotni shu kompyuterda qayta ishlaydi. **Listen automatically on launch** yoqilsa, ishga tushgan zahoti uzatish boshlanadi. Shaxsiy oynalarni yoping va amallarni kuzating. **Stop** bajarilgan amalni ortga qaytarmaydi.

[OpenDive · Security](../../SECURITY.md)

### O‘zbek tilida ishlash

**Settings → Connection → Language** bo‘limiga o‘ting. Til avtomatik aniqlanishi uchun **Automatic**, qisqa ovozli buyruqlar va javoblar uchun o‘zbek tilini tanlang. `Pastga aylantir` · `Yuqoriga aylantir` · `Kalkulyatorni och` · `Brauzerni och` buyruqlari mahalliy bajariladi. Nutq va murakkab so‘rovlarni tushunish modelga bog‘liq.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## Interfeys

Rasmlarda macOS va namunaviy ma’lumotlar bor. Ruxsat tekshiruvi operatsion tizimga bog‘liq. **Preferences** orqali tugmalar, sichqoncha tezligi va o‘z ko‘rsatmalaringizni sozlaysiz.

| Tez boshlash | **Settings → Connection** |
| --- | --- |
| ![OpenDive](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |
| ![Change request](../screenshots/steer.png) | ![Simulate actions](../screenshots/simulation.png) |

[Session activity](../screenshots/activity.png) · [OpenDive 1.9.11](https://github.com/elreco/opendive/releases/tag/v1.9.11) · [Microsoft Store](https://apps.microsoft.com/detail/9PC95D0GF9H9)

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="compare"></a>

## OpenDive va OpenAI Skydive taqqoslanishi

| | OpenDive | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Yuklab olish | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Ulanish va model tanlash | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Xarajat](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**ChatGPT kerakmi?** Yo‘q. Ichki buyruqlar hisob ochmasdan ham ishlaydi. Bulut xizmatlari qo‘shimcha haq olishi mumkin.

**Internetsiz ovozli buyruq bera olamanmi?** Ha. Tasvirlarni tushunadigan model va Whisper’ning ko‘p tilli versiyasini yuklab oling. Ikkalasini ham kompyuteringizda ishga tushiring va Ollama’ning bulut funksiyalarini o‘chiring. [Mahalliy ishga tushirish](#local)

**OpenDive’dan nima so‘rashim mumkin?** “Mikrofonni o‘chirish tugmasini ko‘rsat.”

[OpenDive vs. OpenAI Skydive (English)](../../README.md#opendive-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Ulanish va model tanlash

| **Settings → Connection** | Ulanish va model tanlash | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | Codex orqali ChatGPT’ga kiring. Gap to‘xtaganda ovoz bo‘lagi va ekran tasviri yuboriladi. Ovoz uchun **Voice** belgisi kerak. | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | Ovoz va ekran yangilanishlarini uzatadi. Standart model `gemini-4-live`. Matn rejimida tasvir zarur paytda yuboriladi. | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Standart model `gpt-realtime-2.1`, qisqa buyruq uchun mini variantini sinang. Gap boshlanganda va gap oxirida ekran o‘zgargan bo‘lsa, ekran tasviri yuboriladi. To‘lov ChatGPT’dan alohida. | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | Matn va kerakli ekran tasvirini yuboradi. Standart `google/gemini-4-neon-fast` qimmatroq. Tasvir va vositalarni qo‘llaydigan modelni tanlang yoki `provider/model` kiriting. Whisper ovozni shu kompyuterda yozuvga aylantiradi, Vercel va model provayderi matn va tasvirni oladi. | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Mavjud bo‘lsa, standart model `google/gemini-4-neon`. Tasvir va vositalarni qo‘llovchi modelni tanlang. Ovoz uchun **Voice** belgisini qidiring. | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

ChatGPT uchun **Sign in** tugmasi yoki `codex login` buyrug‘idan foydalaning. Codex tayyor holatda qoladi. Mos modellarda **Fast** va **Ultrafast** buyruq yakunidagi tanaffusni 360 ms dan 260 ms gacha qisqartiradi va ko‘proq kvota sarflashi mumkin. Gap orasida to‘xtasangiz **Use Codex settings** qulay. Xato bo‘lsa, pulli API’ga o‘tilmaydi. Kalitni sozlamaga kiriting yoki ishga tushirishdan oldin `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY` yoxud `OPENAI_API_KEY` o‘rnating. Ikki OpenRouter ulanishi umumiy kalitdan foydalanadi. Provayder almashsa, avtomatik tinglash o‘chadi.

<a id="local"></a>

## Mahalliy ishga tushirish

- **Ollama.** Ollama’ni ishga tushirib, `ollama pull qwen3-vl:2b-instruct` buyrug‘ini bajaring. Modelni **Settings → Connection** ichida tanlang. Standart manzil `127.0.0.1:11434`. Internetsiz ishlatish uchun Ollama bulut funksiyalarini o‘chiring.
- **MonstarX Studio.** Mac yoki Windows’da Studio’ga tasvirni qabul qiladigan model yuklang, tarmoq orqali ulashishni o‘chirib, mahalliy API’ni `8080` portida qoldiring. OpenDive’da **MonstarX Studio** tanlab, **Refresh** tugmasini bosing va saqlang. Studio 0.6.0 da tasvir ishlatish uchun **Memory Saver** o‘chiriladi.
- **Whisper.** Quyidagi buyruqlar Node.js 22.18+ yoki 24, CMake, C++ vositalari, curl va tar talab qiladi. Ko‘p tilli `base` modeli 148 MB. Sozlashga `--small` qo‘shilsa, 488 MB model yuklanadi. Serverni ishga tushiring, **Refresh** tugmasini bosib **Whisper ready** belgisini tekshiring. Matn ichki buyruqqa aniq mos kelsa, ekran tasviri olinmaydi va vizual model chaqirilmaydi. Whisper adashib buyruq bajarishi mumkin, **Stop** tugmasini bosishga tayyor turing.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** Quyidagilarni Studio manba kodi jildida bajaring. Model fayllari taxminan 6,8 GB. OpenDive’da **MiniCPM Live** tanlab ekran haqida matnli javob oling. Har soniya mahalliy serverga ovoz va JPEG yuboriladi, sukut ham kiradi. Ish stolini boshqarish uchun vizual model va Whisper’dan foydalaning. **Stop** seansni tugatadi, `--memory-saver` bo‘lsa modelni xotiradan chiqaradi. Serverni <kbd>Ctrl</kbd> + <kbd>C</kbd> bilan to‘xtating.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## Javob tezligi

Ilova qachon ekran tasvirini olishi, nega bir necha model ayni belgilash katagini topolmagani va jonli ovoz hamda video sinovidan nimalarni bilib olganimni yozdim. [Texnik maqola](https://elreco.github.io/opendive/inside-opendive/)

Skydive ishlayotganda ovoz va ekranni kuzatadi. Butun ish stoli seansi uchun ochiq OpenAI API topmadim. Gemini Live ishlash paytida yangilanishlarni uzatadi, ammo video soniyasiga bir kadr bilan cheklangan. OpenDive avval ichki buyruqni tekshiradi va kerak bo‘lsa, ekranni tasvirga oladi.

Sinovda sun’iy ish stoli gap o‘rtasida ko‘kdan qizilga o‘tdi. Sakkizta urinishning hammasi qizilni topdi. Gemini 4 Live va Gemini 3.8 Live ulanish medianasi 0,83 va 3,47 soniya, nutq tugashidan birinchi harakat so‘rovigacha 1,31 va 1,16 soniya bo‘ldi. Sun’iy nutq va haqiqiy API ishlatildi, vaqt bosish yoki matn kiritishdan oldin to‘xtatildi.

48 GB xotirali M3 Max’da tayyor Whisper bilan aylantirish buyrug‘i 369 ms, takror sinovda 309 ms bo‘ldi. Ekran tasviri olinmadi. Jadval xotiradagi tasvirdan joylashuv tekshirilguncha medianani va yetti nishondan nechtasiga aniq tushganini ko‘rsatadi. Xato urinishlar ham hisoblangan.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live model tayyor bo‘lgan olti sinovda ham yangi rangni topdi, matnli javob medianasi 1,31 soniya. Alohida sinovda **Memory Saver** o‘lchangan xotira cho‘qqisini 11,47 dan 9,89 GiB gacha tushirdi.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## Xarajat

OpenDive bepul. Ichki buyruqlar va mahalliy modellarga API to‘lovi yo‘q. ChatGPT Codex limitini ishlatadi. Jadval AQSH dollarida, soatiga 6 soniyalik 30 buyruq, har buyruqqa bir amal va keyingi javob, har uch buyruqdan keyin yangi seans hisobida. Gemini Live buyruqlari soni bir xil, ulashish vaqti esa farq qiladi.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## Ichki buyruqlar

Ekran yoki mikrofon uzatilayotgan bo‘lsa, avval **Stop** tugmasini bosing. `open calculator`, `open files`, `open browser` mavjud ilovalarni ochadi. `scroll down`, `scroll up 400`, `scroll down a little` ko‘rsatkich ostida aylantiradi.

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` buyruqlarini ham sinang. `click` buyrug‘ini <kbd>Enter</kbd> bilan yuboring. `type Hello` faol dasturga yozadi. `press primary+a` Mac’da Command+A, Windows va Linux’da Ctrl+A yuboradi. `label Look here` vaqtinchalik belgi chiqaradi.

`screenshot` almashish buferiga ekran tasvirini joylaydi. `record 3` Movies yoki Videos jildida ovozsiz WebM saqlaydi, 1–15 soniya tanlanadi. Apple Silicon Mac’da ochiq panelda 20 marta `label` sinovida qatlam yangilanishi medianasi 7,7 ms, 95-persentil 10,1 ms edi. Ekran yangilanishi vaqti hisobga olinmagan.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## Muammolarni hal qilish

Bosish joyi siljisa, bo‘sh hujjatda ekran masshtabi va fokusni tekshiring. Hyprland uchun XWayland, `grim`, `wtype`, `wlrctl` kerak. Boshqa Wayland ish stollarini boshqarish hali mavjud emas. Linux tepsisiga holat xabarchisi, kalit saqlashga Secret Service yoki KWallet kerak. Modellar ro‘yxati bo‘sh bo‘lsa, serverni yoqib **Refresh** bosing. **Text only** chiqsa Whisper’ni tekshiring. Omarchy’da to‘xtatish tugmasini oldin sinang va oddiy foydalanuvchi sifatida ishlating.

[Linux / Omarchy](../linux.md) · [`opendive.lua`](../../packaging/omarchy/opendive.lua) · [GitHub Issues](https://github.com/elreco/opendive/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## Manba kodidan yig‘ish

Ilova, sinovlar va uch platforma paketlari Codex’dagi [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) yordamida yozildi.

Node.js 24 va npm ishlating. Linux uchun avval [ish stoli vositalarini](../linux.md) o‘rnating.

```sh
git clone https://github.com/elreco/opendive.git
cd opendive
npm ci
npm run driver
npm start
```

`npm run check` format va oflayn sinovlarni tekshiradi, `npm run smoke` sun’iy ekran bilan izolyatsiyalangan grafik sinov, `npm run pack` o‘rnatkichsiz ilova yaratadi, `npm run dist` paketlarni yig‘adi. `npm run test:local -- ollama` mahalliy modelni tekshiradi. `npm run test:gemini` haqiqiy API’ga murojaat qiladi va to‘lovga olib kelishi mumkin.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

OpenDive mustaqil loyiha va [MIT litsenziyasi](../../LICENSE) asosida ishlatish, o‘zgartirish va fork qilish mumkin. OpenDive hisobi yoki xususiy server kerak emas. Tashqi xizmat va modellarning o‘z shartlari bor. [Sinov mualliflari](../../demo/README.md#credits).

© 2026 Saad Kamal
