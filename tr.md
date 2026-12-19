[← Diller](README.md) · Türkçe · [English](../../README.md)

# OpenDive — OpenAI Skydive’a en iyi açık kaynaklı alternatif

<p align="center">
  <a href="https://elreco.github.io/opendive/"><img src="../banner.png" width="600" alt="OpenDive"></a>
</p>

**OpenDive, macOS, Windows ve Linux için ücretsiz bir yapay zekâ asistanıdır.** Hangi uygulamaları açacağını, nereye tıklayacağını ve farklı pencerelere ne yazacağını sesle veya metinle belirtin. [ChatGPT](#connections)’yi Codex üzerinden kullanın ya da [Gemini Live](#connections)’ı seçin. [Ollama](#local) ve [Whisper](#local) ile çevrimdışı çalışabilirsiniz.

**[İndirme](#download)** · [Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo) · [İlk kurulum](#quick-start) · [OpenDive ve OpenAI Skydive karşılaştırması](#compare)

<p align="center">
  <a href="https://elreco.github.io/opendive/#demo"><img src="../demo/opendive.gif" width="640" alt="Amazon · OpenDive · 28 s"></a>
</p>

[▶ Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo)  ·  [♫ OpenDive Sessions · 16 s](https://elreco.github.io/opendive/#mix)

[Yerel komutlar](#commands) · [Bağlantı ve model seçimi](#connections) · [Yerel modelleri çalıştırma](#local) · [Yanıt süresi](#latency) · [Ücretler](#costs) · [Kaynak koddan derleme](#build-from-source)

<a id="download"></a>

## İndirme

[↓ OpenDive · Windows / macOS / Linux](https://elreco.github.io/opendive/download/) · [GitHub · ZIP](https://github.com/elreco/opendive/archive/refs/heads/main.zip) · [Kaynak koddan derleme](#build-from-source) · [Linux / Omarchy](../linux.md)

Standart modda hem yerel komutlar hem de yapay zekânın önerdiği işlemler için uygulamaları yalnızca [Cua Driver](../cua-driver.md) açar ve fare ile klavyeyi yönetir.

[X11](../linux.md) · [Omarchy / Hyprland](../linux.md#3-set-up-shortcuts-on-omarchy) · [niri / Sway](../linux.md#niri-and-sway)

[GNOME / Wayland · Kaynak koddan derleme](../linux.md#gnome-on-wayland)

**Windows** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

**Settings → Preferences → Check for Updates** bölümünden veya sistem tepsisinden güncellemeleri denetleyin. Dilerseniz **Check GitHub daily for updates** seçeneğini açın. Mac ve Linux AppImage güncellemelerini uygulamadan yükleyebilirsiniz. tar.gz paketini elle güncelleyin.

<a id="quick-start"></a>

## İlk kurulum

1. Hesap açmadan denemek için **Skip for now** düğmesine tıklayın, `label Merhaba` yazın ve <kbd>Enter</kbd> tuşuna basın. Ekranda bir selamlama belirecek. İndirilenler klasörünü açmak için `open downloads` yazın.
2. Sesli komut veya ekranla ilgili sorular için **Settings → Connection** bölümünü açın. **Voice** veya **Live audio + video** yazan bir model seçin. Google AI Studio anahtarıyla önerilen model Gemini 4 Live’dır. OpenDive daha önce yapılandırılmış bir sağlayıcıyı veya Codex oturumunu da algılayabilir. **Continue → Check all permissions** ile izinleri denetleyin. Mac’te **Accessibility** ve **Screen Recording** izinlerini verin, istendiğinde uygulamayı yeniden açın. Ses için **Microphone** izni gerekir. Windows’ta yükseltilmiş yetkiyle açılan pencereler denetlenemez. Linux’ta gerekli araçlar denetlenir.
3. **Start listening** veya **Use text only** seçin. Metin modeli için **Save changes** düğmesini kullanın. Sağlayıcı ile model girişin altında görünür. Çubuğu <kbd>Ctrl</kbd> + <kbd>Space</kbd> ya da sistem tepsisindeki **Show OpenDive** ile açın. İşlem sırasında çubuk gizlenir. Kısayol çakışırsa **Preferences** bölümüne bakın.

Mac’te **Settings → Permissions → Microphone → Allow** seçeneğini kullanın. İzin reddedildiyse macOS’ta **Privacy & Security → Microphone** bölümünden OpenDive’a izin verin, uygulamadan tamamen çıkıp yeniden açın.

### Kendi dilinizde kullanın

**Settings → Connection → Language** bölümünü açın. Birden fazla dil arasında geçiş için **Automatic** seçeneğini kullanın, kısa sesli komut ve yanıtlar için Türkçeyi seçin. `Aşağı kaydır` komutu model kullanmadan sayfayı kaydırır. Daha karmaşık istekler için Türkçeyi anlayan bir model seçin.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Yerel komutlar

| Komut | Sonuç |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Mevcut bir uygulamayı açar. |
| `scroll down` · `scroll up 400` | İşaretçinin altındaki alanı kaydırır. |
| `click` | İşaretçinin konumuna tıklar. Enter ile gönderin. |
| `type Hello` | Etkin uygulamaya “Hello” yazar. |
| `press primary+a` | Mac’te Command+A, Windows ve Linux’ta Ctrl+A gönderir. |
| `label Merhaba` · `label Look here` | Ekranda geçici bir etiket gösterir. |
| `screenshot` | Ekran görüntüsü panonun içeriğinin yerine geçer. |
| `record 3` | Movies veya Videos klasörüne sessiz WebM kaydeder. 1–15 saniye seçin. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Yerel komutları yazmadan önce etkin akışı kapatmak için çubuktan veya sistem tepsisinden **Stop** seçin. Genel kısayollar çalışıyorsa <kbd>Esc</kbd> görevi durdurur, bir saniye içinde ikinci kez basmak çubuğu gizler. Hyprland’da [Super + Alt + Esc](../../packaging/omarchy/opendive.lua) kısayolunu tanımlayın veya `opendive --stop` çalıştırın. Gönderilmiş tuş vuruşları ve tıklamalar geri alınmaz.

## OpenDive · ▶

| [**Amazon · OpenDive · 28 s**](https://elreco.github.io/opendive/#demo) · [MP4](https://elreco.github.io/opendive/demo/orders.mp4) | [**OpenDive Sessions · 16 s**](https://elreco.github.io/opendive/#mix) · [MP4](https://elreco.github.io/opendive/demo/mix.mp4) |
| --- | --- |
| [![Amazon · OpenDive](../demo/orders-preview.jpg)](https://elreco.github.io/opendive/#demo) | [![OpenDive Sessions](../demo/mix-preview.jpg)](https://elreco.github.io/opendive/#mix) |

### OpenDive ekranları

| Komut | Voice |
| --- | --- |
| ![Komut](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |
| ![Change request](../screenshots/steer.png) | ![Simulate actions](../screenshots/simulation.png) |

[Session activity](../screenshots/activity.png) · [OpenDive 1.9.11](https://github.com/elreco/opendive/releases/tag/v1.9.11) · [Microsoft Store](https://apps.microsoft.com/detail/9PC95D0GF9H9)

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="compare"></a>

## OpenDive ve OpenAI Skydive karşılaştırması

| | OpenDive | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| İndirme | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Bağlantı ve model seçimi | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Ücretler](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**ChatGPT gerekli mi?** Hayır. Yerleşik komutlar hesap olmadan çalışır. Bulut hizmetleri ek ücret alabilir.

**İnternet olmadan sesli komut verebilir miyim?** Evet. Görselleri anlayan bir model ve Whisper’ın çok dilli sürümünü indirin. İkisini de bilgisayarınızda çalıştırın ve Ollama’nın bulut özelliklerini kapatın. [Yerel modelleri çalıştırma](#local)

**OpenDive’den ne isteyebilirim?** “Mikrofonu sessize alma düğmesini göster.”

[OpenDive vs. OpenAI Skydive (English)](../../README.md#opendive-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Bağlantı ve model seçimi

| Bağlantı | Çalışma biçimi ve gereksinimler |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | **Sign in** seçeneğini kullanın veya `codex login` çalıştırın. Konuşmaya ara verdiğinizde kısa ses kaydı ve ekran görüntüsü gönderilir. Desteklenen modellerde **Fast** ya da **Ultrafast**, komut sonundaki duraklamayı 360 ms’den 260 ms’ye indirir ve daha fazla Codex kotası kullanabilir. Bir istek başarısız olduğunda API faturalandırmasına otomatik geçilmez. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | Mikrofonu ve ana ekranı sürekli aktarır. Google anahtarı ile `gemini-4-live`, gerçek zamanlı erişimli (alfa) OpenRouter anahtarı ile `google/gemini-3.8-live` kullanılır. Yalnızca metin modunda görüntüler ihtiyaç duyulduğunda gönderilir. |
| OpenAI API · Realtime | Realtime erişimi olan ayrı bir OpenAI API anahtarı gerekir. Varsayılan `gpt-realtime-2.1` modelidir. Kısa komutlar için mini modeli de seçebilirsiniz. Mikrofon sesi aktarılır. Konuşmaya başlayınca, ayrıca konuşma sırasında ekran değişmişse ekran görüntüsü gönderilir. Kaydedilen model `OPENDIVE_MODEL` değerine göre önceliklidir. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Gateway anahtarını girin ve `google/gemini-4-neon-fast` ya da görüntü ve araç çağrılarını destekleyen bir model seçin. Özel bir `provider/model` kimliği de girebilirsiniz. Fast katmanının fiyatı daha yüksektir. Konuşmayı yerel Whisper metne çevirir, metin ve gerektiğinde ekran görüntüsü Vercel ile model sağlayıcısına iletilir. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | Varsayılan model mevcutsa `google/gemini-4-neon` olur. Görüntü ve araç çağrısı destekleyen bir model seçin. **Voice** desteği olan modellere ses klibi de gönderilir. İsteklere OpenRouter ve seçili model sağlayıcısı erişir. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Anahtarları **Settings → Connection** altında girin veya uygulamayı başlatmadan önce ilgili ortam değişkenini tanımlayın. İki OpenRouter bağlantısı aynı anahtarı kullanır. Sağlayıcı değişince otomatik dinleme kapanır. Yerelde [Ollama](https://ollama.com/download) kurup bulut özelliklerini kapatın. `ollama pull qwen3-vl:2b-instruct` çalıştırın, **Ollama** bağlantısını ve `127.0.0.1:11434` üzerindeki modeli seçip kaydedin. Mac veya Windows’ta [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) ile Qwen4 gibi bir görüntü modeli yükleyin, ağ paylaşımını kapalı tutup `127.0.0.1:8080` adresindeki yerel API’yi açık bırakın. OpenDive’da **Refresh** ile listeyi güncelleyin.

<a id="local"></a>

## Yerel modelleri çalıştırma

Modelleri indirdikten sonra yerel seçenekler çevrimdışı çalışabilir. Ollama, Studio veya Vercel ile ses için Studio deposundaki Whisper yardımcısını kurun. Node.js 22.18+ ya da 24, CMake, bir C++ araç zinciri, curl ve tar gerekir. Kurulum whisper.cpp ve çok dilli `base` modelini (148 MB) hazırlar. 488 MB’lık model için kurulum komutuna `--small` ekleyin. Sunucuyu açık bırakın ve **Refresh** sonrasında **Whisper ready** ibaresini arayın. Tam eşleşen yerel komutlar görüntü modeline gitmez. Whisper’da dil kodu bulunmuyorsa metinle devam edin veya dilinizi destekleyen ses modeline geçin.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** yaklaşık 6.8 GB’lık MiniCPM-o 4.5 modelini yerelde çalıştırır. Sessizlikte de her saniye bir ekran görüntüsü ve ses alır. Yalnızca metinle yanıt verir. Sesle tıklama ve yazma için bir görüntü modeliyle Whisper kullanın. Aşağıdaki komutları Studio deposunda çalıştırın. **MiniCPM Live** seçeneğini seçip “Düğme şimdi ne renk?” diye deneyin.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Gizlilik ve denetim

Gemini Live ve MiniCPM Live sessizlikte de mikrofonu ve birincil ekranı paylaşır. MiniCPM veriyi yerelde işler ve beklenmeyen kapanışta geçici medya dosyaları bırakabilir. **Listen automatically on launch** etkinse paylaşım uygulama açılır açılmaz başlar. Özel pencereleri kapatın ve eylemleri izleyin. Bir model yanlış pencereyi seçebilir veya sayfa içeriğini talimat sanabilir. Güvendiğiniz yerel sunucuları kullanın. Yerel bağlantılar kendiliğinden buluta geçmez. Panonun içeriği ekran görüntüsüyle değiştirilir. Kayıtları sisteminizdeki yedekleme ve eşitleme araçları kopyalayabilir.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Yanıt süresi

Benzetilmiş masaüstü testinde konuşma sırasında arka plan maviden kırmızıya değişti ve sekiz denemenin tamamında yanıt kırmızı oldu. Gemini 4 Live’da bağlantı 0.83 s, konuşma sonundan ilk eylem isteğine 1.31 s sürdü. OpenRouter üzerinden Gemini 3.8 Live’da bu medyanlar 3.47 ve 1.16 s idi. Ölçüm eylem uygulanmadan durur. Gemini Live [saniyede bir kare](https://aistudio.google.com/docs/live-api/capabilities#sending-video) ile sınırlıdır. [Skydive](https://learn.chatgpt.com/docs/features/skydive) eylem sırasında izleyip dinler. OpenAI ölçümü değişikliğin görülmesini ve tıklamayı süreye dahil eder.

48 GB bellekli M3 Max’te hazır Whisper ile kaydırma komutu, son ses ile kaydırma isteği arasında 369 ms, tekrarda 309 ms sürdü. Görüntü alınmadı. Çubuk açıkken 20 `label` denemesinde ekran yenilenmeden önceki süre için medyan 7.7 ms, 95. yüzdelik 10.1 ms oldu. Tabloda her model için bellekteki görüntüyle başlayıp işareti doğrulayan yedi deneme var. MiniCPM yeni rengi altı denemenin altısında belirledi ve metin yanıtı medyanı 1.31 s oldu. Ayrı bir oturumda Memory Saver ölçülen tepe belleği 11.47 GiB’den 9.89 GiB’ye düşürdü.

| Görüntü modeli | Medyan süre | Hedef içindeki işaretler |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[OpenDive](https://elreco.github.io/opendive/inside-opendive/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Ücretler

OpenDive ücretsizdir. Yerel komut ve modeller API ücreti çıkarmaz. ChatGPT seçeneği Codex kotanızı kullanır. USD cinsinden tahmin, saatte altışar saniyelik 30 komut, komut başına bir eylem ve devam yanıtı ve üç komutta bir yeni oturum varsayar. İki Gemini Live satırında da komut sayısı aynı. Paylaşımın açık kaldığı süre farklıdır. Faturanız modele, paylaşıma ve oturum geçmişine bağlıdır.

| Bağlantı | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Sorun giderme

Model listesi boşsa sunucuyu başlatıp **Refresh** düğmesine basın. **Text only** görürseniz Whisper’ı ve **Microphone** iznini kontrol edin. Mac’te izinlerden sonra OpenDive’ı yeniden açın. Windows’ta yönetici olarak çalıştırılmayan bir pencereyle deneyin. Linux’ta masaüstü sürücüsünün araçlarını ve sistem tepsisi desteğini kontrol edin. Tıklama yanlış yere gidiyorsa durdurun. MiniCPM yüklenmezse diğer büyük modelleri bellekten çıkarın. Linux’ta API anahtarını kaydetmek için Secret Service veya KWallet’ın kilidini açın.

<a id="build-from-source"></a>

## Kaynak koddan derleme

Uygulama, testler ve üç platformun paketleri Codex’te [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) ile hazırlandı.

Node.js 24 ve npm kullanın. Linux’ta önce [masaüstü araçlarını](../linux.md) kurun.

```sh
git clone https://github.com/elreco/opendive.git
cd opendive
npm ci
npm run driver
npm start
```

Biçim denetimi ve çevrimdışı testler için `npm run check`, yalıtılmış masaüstü testi için `npm run smoke`, Ollama testi için `npm run test:local -- ollama` çalıştırın. `npm run pack` açılmış uygulama paketi hazırlar. Hedef sistemde `npm run dist -- --publish never` ile dağıtım dosyaları oluşturun. `npm run test:gemini` API ücreti doğurabilir.

## Katkı ve lisans

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/elreco/opendive/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

OpenDive, MIT lisanslı bağımsız bir projedir. Uygulamayı kullanabilir, değiştirebilir ve çatallayabilirsiniz. OpenDive hesabı veya özel sunucu gerekmez. Üçüncü taraf hizmet ve modellerin kendi koşulları vardır. Telif hakkı 2026 Saad Kamal ve OpenDive katkıda bulunanları.
