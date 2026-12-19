[← Dillər](README.md) · Azərbaycanca · [English](../../README.md)

# OpenDive — OpenAI Skydive üçün ən yaxşı açıq mənbəli alternativ

<p align="center">
  <a href="https://elreco.github.io/opendive/"><img src="../banner.png" width="600" alt="OpenDive"></a>
</p>

**OpenDive macOS, Windows və Linux üçün pulsuz süni intellekt köməkçisidir.** Səsli və ya yazılı əmrlə tətbiqləri açdırın, müxtəlif pəncərələrdə klikləyin və mətn daxil edin. Codex vasitəsilə [ChatGPT](#connections)-dən və ya [Gemini Live](#connections)-dan istifadə edin. İnternetsiz işləmək üçün [Ollama](#local) və [Whisper](#local)-i seçin.

**[Yükləmə](#download)** · [Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo) · [İlk quraşdırma](#quick-start) · [OpenDive və OpenAI Skydive müqayisəsi](#compare)

<p align="center">
  <a href="https://elreco.github.io/opendive/#demo"><img src="../demo/opendive.gif" width="640" alt="Amazon · OpenDive · 28 s"></a>
</p>

[▶ Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo)  ·  [♫ OpenDive Sessions · 16 s](https://elreco.github.io/opendive/#mix)

[Yerli əmrlər](#commands) · [Bağlantı seçimi](#connections) · [Yerli modellər](#local) · [Cavab sürəti](#latency) · [Xərclər](#costs) · [Mənbə kodundan yığma](#build-from-source)

<a id="download"></a>

## Yükləmə

[↓ OpenDive · Windows / macOS / Linux](https://elreco.github.io/opendive/download/) · [GitHub · ZIP](https://github.com/elreco/opendive/archive/refs/heads/main.zip) · [Mənbə kodundan yığma](#build-from-source) · [Linux / Omarchy](../linux.md)

Standart rejimdə tətbiqləri yalnız [Cua Driver](../cua-driver.md) açır, siçanı və klaviaturanı idarə edir.

[X11](../linux.md) · [Omarchy / Hyprland](../linux.md#3-set-up-shortcuts-on-omarchy) · [niri / Sway](../linux.md#niri-and-sway)

[GNOME / Wayland · Mənbə kodundan yığma](../linux.md#gnome-on-wayland)

**Windows** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Yeniləmələri **Settings → Preferences → Check for Updates** bölməsindən və ya sistem sahəsindən yoxlayın. İstəsəniz **Check GitHub daily for updates** seçimini aktivləşdirin. Mac və Linux AppImage yeniləməni tətbiqdən quraşdırır. tar.gz paketini əl ilə yeniləyin.

<a id="quick-start"></a>

## İlk quraşdırma

1. Hesabsız sınamaq üçün **Skip for now** seçin, `label Salam` yazıb <kbd>Enter</kbd> düyməsini basın. Ekranda «Salam» görünəcək. Yükləmələr qovluğunu açmaq üçün `open downloads` yazın.
2. Səs və ekranla bağlı suallar üçün **Settings → Connection** açın. **Voice** və ya **Live audio + video** işarəli model seçin. Google AI Studio açarı ilə ilkin seçim Gemini 4 Live-dır. Əvvəldən qurulmuş bağlantı və ya Codex girişi də tapıla bilər. **Continue → Check all permissions** seçin. Mac-də **Accessibility** və **Screen Recording** icazəsi verin, lazım olsa tətbiqi yenidən açın. Səs üçün **Microphone** icazəsi verin. Windows-da yüksək səlahiyyətli pəncərələr idarə edilmir. Linux-da tətbiq masaüstü alətlərini yoxlayır.
3. **Start listening** və ya **Use text only** düyməsini seçin. Mətn modeli üçün **Save changes** seçin. Təchizatçı və model giriş xanasının altında görünür. Paneli <kbd>Ctrl</kbd> + <kbd>Space</kbd> və ya sistem sahəsində **Show OpenDive** ilə çağırın. İş zamanı panel gizlənir. Qısayolu **Preferences** bölməsində yoxlayın.

Mac-da **Settings → Permissions → Microphone → Allow** seçin. İcazə rədd edilibsə, macOS-da **Privacy & Security → Microphone** bölməsində OpenDive-yə icazə verin, sonra tətbiqi tam bağlayıb yenidən açın.

### Öz dilinizdə istifadə

**Settings → Connection → Language** bölməsini açın. Dillər arasında keçmək üçün **Automatic**, qısa əmrlər və cavablar üçün Azərbaycan dilini seçin. `Aşağı sürüşdür` yerli sürüşdürmə əmridir. Daha mürəkkəb suallar üçün dili anlayan model tələb olunur.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Yerli əmrlər

| Əmr | Nəticə |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Mövcud tətbiqi açır. |
| `scroll down` · `scroll up 400` | Göstəricinin altındakı hissəni sürüşdürür. |
| `click` | Göstəricinin olduğu nöqtəyə klikləyir. Enter ilə göndərin. |
| `type Hello` | Aktiv tətbiqdə “Hello” yazır. |
| `press primary+a` | Mac-də Command+A, Windows və Linux-da Ctrl+A göndərir. |
| `label Salam` · `label Look here` | Müvəqqəti yazı göstərir. |
| `screenshot` | Mübadilə buferini ekran görüntüsü ilə əvəz edir. |
| `record 3` | Movies və ya Videos qovluğuna səssiz WebM yazır. 1–15 saniyə seçin. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Aktiv paylaşımı bağlamaq üçün paneldə və ya sistem sahəsində **Stop** basın. Qlobal qısayol işləyirsə, <kbd>Esc</kbd> işi dayandırır və bir saniyə içində ikinci basma paneli gizlədir. Hyprland-da [Super + Alt + Esc](../../packaging/omarchy/opendive.lua) təyin edin və ya `opendive --stop` icra edin. Artıq icra edilmiş klik və yazılar geri alınmır.

## OpenDive · ▶

| [**Amazon · OpenDive · 28 s**](https://elreco.github.io/opendive/#demo) · [MP4](https://elreco.github.io/opendive/demo/orders.mp4) | [**OpenDive Sessions · 16 s**](https://elreco.github.io/opendive/#mix) · [MP4](https://elreco.github.io/opendive/demo/mix.mp4) |
| --- | --- |
| [![Amazon · OpenDive](../demo/orders-preview.jpg)](https://elreco.github.io/opendive/#demo) | [![OpenDive Sessions](../demo/mix-preview.jpg)](https://elreco.github.io/opendive/#mix) |

### OpenDive pəncərələri

| Əmr | Voice |
| --- | --- |
| ![Əmr](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |
| ![Change request](../screenshots/steer.png) | ![Simulate actions](../screenshots/simulation.png) |

[Session activity](../screenshots/activity.png) · [OpenDive 1.9.11](https://github.com/elreco/opendive/releases/tag/v1.9.11) · [Microsoft Store](https://apps.microsoft.com/detail/9PC95D0GF9H9)

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="compare"></a>

## OpenDive və OpenAI Skydive müqayisəsi

| | OpenDive | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Yükləmə | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Bağlantı seçimi | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Xərclər](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**ChatGPT lazımdırmı?** Xeyr. Daxili əmrlər hesab olmadan işləyir. Bulud xidmətləri ödənişli ola bilər.

**İnternetsiz səsli əmrlər verə bilərəmmi?** Bəli. Şəkilləri tanıyan model və çoxdilli Whisper yükləyin. Hər ikisini kompüterinizdə işə salın və Ollama-nın bulud funksiyalarını söndürün. [Yerli modellər](#local)

**OpenDive-dən nə istəyə bilərəm?** “Mikrofonu söndürən düyməni göstər.”

[OpenDive vs. OpenAI Skydive (English)](../../README.md#opendive-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Bağlantı seçimi

| Bağlantı | İş qaydası və tələblər |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | **Sign in** seçin və ya `codex login` işlədin. Danışıqda fasilə olduqda səs parçası və ekran görüntüsü göndərilir. Dəstəklənən modellərdə **Fast** və **Ultrafast** sükut həddini 360 ms-dən 260 ms-ə endirir və daha çox Codex limiti istifadə edə bilər. Uğursuz sorğu ödənişli API-yə keçmir. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | Dinləmə zamanı mikrofon və əsas ekran ötürülür. Google açarı ilə `gemini-4-live` seçin. Real vaxt girişli (alfa) OpenRouter açarı `google/gemini-3.8-live` üçün lazımdır. Mətn rejimində ekran görüntüsü tələb olunduqda göndərilir. |
| OpenAI API · Realtime | Realtime girişli ayrıca OpenAI API açarı istifadə edin. İlkin model `gpt-realtime-2.1`-dir. Qısa əmrlər üçün mini model var. Danışığın əvvəlində, ekran dəyişibsə isə fasilədə yenidən şəkil göndərilir. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Açarı daxil edin, `google/gemini-4-neon-fast` və ya şəkil və alət çağırışları qəbul edən başqa model seçin. Xüsusi `provider/model` ID-si də mümkündür. Fast tarifi bahadır. Səsi Whisper yerli olaraq mətnə çevirir. Mətn və lazım olan şəkillər Vercel-ə və seçilən model təchizatçısına gedir. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | Mümkün olduqda `google/gemini-4-neon` seçilir. Görüntü və alətləri dəstəkləyən model tələb olunur. **Voice** modelinə qısa səs parçası da gedir. OpenRouter ilə model təchizatçısı sorğunu alır. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Açarı **Settings → Connection** bölməsində yazın və ya öncədən uyğun mühit dəyişənini təyin edin. OpenRouter seçimləri eyni açardan istifadə edir. Təchizatçı dəyişəndə avtomatik dinləmə bağlanır. [Ollama](https://ollama.com/download) üçün bulud funksiyalarını söndürün, `ollama pull qwen3-vl:2b-instruct` icra edin, **Ollama** bağlantısında `127.0.0.1:11434` üzərindəki modeli seçin. [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) üçün Mac və ya Windows-da Qwen4 kimi şəkil modeli yükləyin. Şəbəkə paylaşımını söndürün, yerli API-ni `127.0.0.1:8080` ünvanında saxlayın və **Refresh** düyməsini basın.

<a id="local"></a>

## Yerli modellər

Modellər endikdən sonra yerli seçimlər internetsiz işləyə bilir. Ollama, Studio və ya Vercel ilə səs üçün aşağıdakı Whisper quraşdırmasını edin. Node.js 22.18+ və ya 24, CMake, C++ alətləri, curl və tar lazımdır. Quraşdırma çoxdilli `base` (148 MB) modelini endirir. 488 MB model üçün quraşdırmaya `--small` əlavə edin. Serveri açıq saxlayın, **Refresh** basın və **Whisper ready** yazısını axtarın. Dəqiq yerli əmr görüntü modelinə göndərilmir.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** yerli MiniCPM-o 4.5 serverinə (təxminən 6.8 GB model) qoşulur. Səssizlikdə belə hər saniyə bir ekran şəkli və səs göndərir. Cavablar mətndir. Səslə klik və yazı üçün görüntü modeli ilə Whisper qoşun. Studio qovluğunda aşağıdakı əmrləri icra edin, **MiniCPM Live** seçib düymənin rəngini soruşun.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Məxfilik

Gemini Live və MiniCPM Live siz susanda belə mikrofonu və əsas ekranı paylaşır. MiniCPM yerli işləyir və qəfil dayanarsa müvəqqəti media faylları qala bilər. **Listen automatically on launch** tətbiqi açan kimi paylaşımı başladır. Məxfi pəncərələri bağlayın, modelin hər addımını izləyin. Model hədəfi səhv seçə və səhifədəki mətni təlimat saya bilər. Yerli bağlantılar avtomatik olaraq buluda keçmir. Ekran şəkli mübadilə buferini əvəz edir.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Cavab sürəti

Sınaq masaüstündə səs yazısının ortasında fon göydən qırmızıya dəyişdirildi. Səkkiz cavabın hamısı qırmızı oldu. Bağlantı və danışıq sonundan ilk fəaliyyət tələbinə qədər median Google Gemini 4 Live üçün 0.83 və 1.31 s, OpenRouter Gemini 3.8 Live üçün 3.47 və 1.16 s idi. Klikin özü hesablanmadı. Gemini Live [saniyədə bir kadr](https://aistudio.google.com/docs/live-api/capabilities#sending-video) ötürür. [Skydive](https://learn.chatgpt.com/docs/features/skydive) işləyərkən ekranı izləyir. OpenAI sınağı yeni məlumatı görməkdən klikə qədər ölçür.

48 GB yaddaşlı M3 Max-də hazır Whisper ilə sürüşdürmə son səsdən başlayaraq 369 ms, təkrarda 309 ms çəkdi. Bu əmrlər üçün görüntü çəkilmədi. Açıq paneldə 20 `label` sınağında median 7.7 ms idi. Cədvəl hər görüntü modelinin yaddaşdakı şəkildən işarənin yoxlanmasına qədər yeddi sınağını göstərir. MiniCPM altı sınağın hamısında yeni rəngi tanıdı, mətn cavabının medianı 1.31 s oldu. Ayrı sınaqda Memory Saver yaddaş pikini 11.47-dən 9.89 GiB-yə endirdi.

| Görüntü modeli | Median vaxt | Hədəfə düşən işarələr |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[OpenDive](https://elreco.github.io/opendive/inside-opendive/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Xərclər

OpenDive pulsuzdur, yerli model və əmrlərdə API xərci yoxdur. ChatGPT Codex limitini istifadə edir. USD hesabı saatda altı saniyəlik 30 əmrə, hər əmrdə bir hərəkət və davam cavabına, hər üç əmrdə yeni sessiyaya əsaslanır. Gemini Live sətirlərində əmr sayı eynidir, paylaşım vaxtı fərqlidir.

| Bağlantı | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Nasazlıqlar

Siyahı boşdursa yerli serveri başladın və **Refresh** seçin. **Text only** görünürsə Whisper serverini və mikrofon icazəsini yoxlayın. Mac-də icazələrdən sonra tətbiqi yenidən açın. Linux-da yardımçı proqramları yoxlayın və açarı saxlamaq üçün Secret Service və ya KWallet kilidini açın. Səhv yerə klik olarsa işi dayandırın. MiniCPM yüklənmirsə, digər iri modelləri yaddaşdan çıxarın.

<a id="build-from-source"></a>

## Mənbə kodundan yığma

Tətbiq, testlər və paketlər Codex-də [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) ilə hazırlanıb.

Node.js 24 və npm lazımdır. Linux-da əvvəlcə [masaüstü alətlərini](../linux.md) quraşdırın.

```sh
git clone https://github.com/elreco/opendive.git
cd opendive
npm ci
npm run driver
npm start
```

Format və oflayn test üçün `npm run check`, qrafik sınaq üçün `npm run smoke`, yerli model üçün `npm run test:local -- ollama` istifadə edin. `npm run pack` və `npm run dist -- --publish never` paketlər yaradır. `npm run test:gemini` API xərci yarada bilər.

## Töhfə və lisenziya

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/elreco/opendive/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

OpenDive müstəqil MIT layihəsidir. İstifadə edə, dəyişdirə və öz nüsxənizi yarada bilərsiniz. OpenDive hesabı və ya özəl server tələb olunmur. Üçüncü tərəf modelləri və xidmətləri ayrıca şərtlərə tabedir. Müəllif hüquqları 2026 Saad Kamal və OpenDive iştirakçılarına məxsusdur.
