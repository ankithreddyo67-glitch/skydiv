[← שפות](README.md) · עברית · [English](../../README.md)

# OpenDive — החלופה הטובה ביותר ל־OpenAI Skydive בקוד פתוח

<p align="center">
  <a href="https://elreco.github.io/opendive/"><img src="../banner.png" width="600" alt="OpenDive"></a>
</p>

**OpenDive הוא סוכן בינה מלאכותית חינמי לשולחן העבודה ב־macOS, ב־Windows וב־Linux.** בקשו ממנו בקול או בכתב לפתוח יישומים, ללחוץ על כפתורים ולהקליד בחלונות שונים. אפשר להשתמש ב־[ChatGPT](#connections) דרך Codex או לבחור ב־[Gemini Live](#connections). לעבודה ללא חיבור לאינטרנט השתמשו ב־[Ollama](#local) וב־[Whisper](#local).

**[הורדה](#download)** · [Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo) · [הפעלה ראשונה](#quick-start) · [השוואה בין OpenDive ל־OpenAI Skydive](#compare)

<p align="center">
  <a href="https://elreco.github.io/opendive/#demo"><img src="../demo/opendive.gif" width="640" alt="Amazon · OpenDive · 28 s"></a>
</p>

[▶ Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo)  ·  [♫ OpenDive Sessions · 16 s](https://elreco.github.io/opendive/#mix)

[פקודות מקומיות](#commands) · [בחירת חיבור](#connections) · [מודלים מקומיים](#local) · [זמני תגובה](#latency) · [עלויות](#costs) · [בנייה מהמקור](#build-from-source)

<a id="download"></a>

## הורדה

[↓ OpenDive · Windows / macOS / Linux](https://elreco.github.io/opendive/download/) · [GitHub · ZIP](https://github.com/elreco/opendive/archive/refs/heads/main.zip) · [בנייה מהמקור](#build-from-source) · [Linux / Omarchy](../linux.md)

במצב רגיל, רק [Cua Driver](../cua-driver.md) מפעיל יישומים ושולט בעכבר ובמקלדת.

[X11](../linux.md) · [Omarchy / Hyprland](../linux.md#3-set-up-shortcuts-on-omarchy) · [niri / Sway](../linux.md#niri-and-sway)

[GNOME / Wayland · בנייה מהמקור](../linux.md#gnome-on-wayland)

**Windows** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

בדקו עדכונים ב־**Settings → Preferences → Check for Updates** או במגש המערכת. אפשר להפעיל **Check GitHub daily for updates**. ב־Mac וב־Linux AppImage אפשר להתקין את העדכון מתוך היישום. עדכנו חבילות tar.gz ידנית.

<a id="quick-start"></a>

## הפעלה ראשונה

1. כדי לנסות בלי חשבון, בחרו **Skip for now**, הקלידו `label שלום` ולחצו על <kbd>Enter</kbd>. המילה ״שלום״ תופיע על המסך. הקלידו `open downloads` כדי לפתוח את תיקיית ההורדות.
2. לפקודות קוליות או לשאלות על המסך פתחו **Settings → Connection** ובחרו מודל עם **Voice** או **Live audio + video**. עם מפתח Google AI Studio תוצע Gemini 4 Live. אפשר לזהות גם חיבור שמור או כניסה ל־ChatGPT דרך Codex. לחצו **Continue → Check all permissions**. ב־Mac אפשרו **Accessibility** ו־**Screen Recording** והפעילו מחדש לפי הצורך. העניקו **Microphone** לקול. ב־Windows אין שליטה בחלונות מוגבהים. בלינוקס נבדקים כלי שולחן העבודה.
3. בחרו **Start listening** או **Use text only**. למודל טקסט בחרו **Save changes**. הספק והמודל מופיעים מתחת לקלט. פתחו את הסרגל עם <kbd>Ctrl</kbd> + <kbd>Space</kbd> או **Show OpenDive** במגש המערכת. הסרגל מסתתר בזמן הפעולה. בדקו **Preferences** אם הקיצור תפוס.

ב־Mac בחרו **Settings → Permissions → Microphone → Allow**. אם הגישה נדחתה, אפשרו אותה ל־OpenDive תחת **Privacy & Security → Microphone** ב־macOS, צאו מהיישום לגמרי והפעילו אותו מחדש.

### שפה

פתחו **Settings → Connection → Language**. בחרו **Automatic** למעבר בין שפות או עברית לפקודות קצרות ותשובות. נסו `גלול למטה` לגלילה מקומית. לבקשות מורכבות דרוש מודל שמבין עברית.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## פקודות מקומיות

| פקודה | פעולה |
| --- | --- |
| `open calculator` · `open files` · `open browser` | פותחת יישום זמין. |
| `scroll down` · `scroll up 400` | גוללת מתחת לסמן. |
| `click` | לוחצת במיקום הסמן. שלחו ב־Enter. |
| `type Hello` | מקלידה ״Hello״ ביישום הפעיל. |
| `press primary+a` | שולחת Command+A ב־Mac או Ctrl+A ב־Windows ובלינוקס. |
| `label שלום` · `label Look here` | מציגה תווית זמנית. |
| `screenshot` | מחליפה את תוכן הלוח בצילום מסך. |
| `record 3` | שומרת WebM שקט ב־Movies או Videos. בחרו 1–15 שניות. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

לסיום השיתוף, לחצו **Stop** בסרגל או במגש. <kbd>Esc</kbd> עוצר משימה כאשר הקיצור זמין, ולחיצה נוספת בתוך שנייה מסתירה את הסרגל. ב־Hyprland הגדירו [Super + Alt + Esc](../../packaging/omarchy/opendive.lua) או הריצו `opendive --stop`. לחיצה או הקלדה שכבר בוצעו נשארות בתוקף.

## OpenDive · ▶

| [**Amazon · OpenDive · 28 s**](https://elreco.github.io/opendive/#demo) · [MP4](https://elreco.github.io/opendive/demo/orders.mp4) | [**OpenDive Sessions · 16 s**](https://elreco.github.io/opendive/#mix) · [MP4](https://elreco.github.io/opendive/demo/mix.mp4) |
| --- | --- |
| [![Amazon · OpenDive](../demo/orders-preview.jpg)](https://elreco.github.io/opendive/#demo) | [![OpenDive Sessions](../demo/mix-preview.jpg)](https://elreco.github.io/opendive/#mix) |

### מסכים ב־OpenDive

| פקודה | Voice |
| --- | --- |
| ![פקודה](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |
| ![Change request](../screenshots/steer.png) | ![Simulate actions](../screenshots/simulation.png) |

[Session activity](../screenshots/activity.png) · [OpenDive 1.9.11](https://github.com/elreco/opendive/releases/tag/v1.9.11) · [Microsoft Store](https://apps.microsoft.com/detail/9PC95D0GF9H9)

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="compare"></a>

## השוואה בין OpenDive ל־OpenAI Skydive

| | OpenDive | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| הורדה | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| בחירת חיבור | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [עלויות](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**האם צריך את ChatGPT?** לא. הפקודות המובנות פועלות בלי חשבון. שירותי ענן עשויים לגבות תשלום נוסף.

**אפשר לתת פקודות קוליות בלי אינטרנט?** כן. הורידו מודל שמבין תמונות ואת הגרסה הרב־לשונית של Whisper. הפעילו את שניהם במחשב שלכם וכבו את תכונות הענן של Ollama. [מודלים מקומיים](#local)

**מה אפשר לבקש מ־OpenDive?** “הראה לי את הכפתור להשתקת המיקרופון.”

[OpenDive vs. OpenAI Skydive (English)](../../README.md#opendive-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## בחירת חיבור

| חיבור | אופן הפעולה ודרישות |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | בחרו **Sign in** או הריצו `codex login`. שמע ותמונה נשלחים אחרי הפסקה בדיבור. במודלים מתאימים **Fast** ו־**Ultrafast** מקצרים את ההשהיה מ־360 ל־260 מילישניות ועשויים להגדיל את צריכת מכסת Codex. כשל לא מעביר אתכם לחיוב API. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | מזרים שמע ואת המסך הראשי. השתמשו ב־`gemini-4-live` עם מפתח Google, או ב־`google/gemini-3.8-live` עם מפתח OpenRouter וגישה בזמן אמת (אלפא). במצב טקסט תמונות נשלחות לפי הצורך. |
| OpenAI API · Realtime | נדרש מפתח OpenAI API נפרד עם גישת Realtime. ברירת המחדל היא `gpt-realtime-2.1`. אפשר לבחור mini לפקודות קצרות. צילום נשלח בתחילת הדיבור ושוב אם המסך השתנה עד ההפסקה. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | הזינו מפתח gateway ובחרו `google/gemini-4-neon-fast`, מודל תמונות וכלים אחר או מזהה `provider/model` מותאם. תעריף Fast גבוה יותר. Whisper מתמלל מקומית. Vercel וספק המודל מקבלים תמלול ותמונות לפי הצורך. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | ברירת המחדל היא `google/gemini-4-neon` כשהוא זמין. בחרו מודל שתומך בתמונות וכלים. **Voice** מאפשר גם שליחת קטעי שמע. OpenRouter וספק המודל מקבלים את נתוני הבקשה. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

הדביקו מפתחות ב־**Settings → Connection** או הגדירו משתני סביבה לפני ההפעלה. שני חיבורי OpenRouter חולקים מפתח. החלפת ספק מכבה האזנה אוטומטית. התקינו [Ollama](https://ollama.com/download), כבו תכונות ענן והריצו `ollama pull qwen3-vl:2b-instruct`. בחרו את המודל בחיבור **Ollama** ב־`127.0.0.1:11434`. ב־[MonstarX Studio](https://github.com/saadkamal/monstarx-studio) ב־Mac או ב־Windows טענו מודל ראייה כגון Qwen4. השאירו שיתוף רשת כבוי ו־API מקומי ב־`127.0.0.1:8080`, ואז לחצו **Refresh**.

<a id="local"></a>

## מודלים מקומיים

אחרי הורדת המודלים אפשר לעבוד במצב לא מקוון. ל־Whisper עם Ollama, Studio או Vercel דרושים Node.js 22.18+ או 24, ‏CMake, כלי C++‎, ‏curl ו־tar. ההתקנה מורידה את `base` הרב־לשוני (148 MB). למודל 488 MB הוסיפו `--small` להתקנה. השאירו את השרת פועל, לחצו **Refresh** ובדקו **Whisper ready**. פקודה מקומית שזוהתה במדויק אינה דורשת מודל ראייה. לשפה שאינה זמינה ב־Whisper אפשר להקליד או לבחור מודל קולי מתאים.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** פועל עם שרת MiniCPM-o 4.5 מקומי וקובצי מודל בהיקף של כ־6.8 GB. הוא מקבל קול ותמונה מדי שנייה גם בשקט ועונה בטקסט. להפעלת לחיצות או הקלדה בקול בחרו מודל ראייה ו־Whisper. הריצו את הפקודות בתיקיית Studio, בחרו **MiniCPM Live** ושאלו על צבע כפתור.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## פרטיות

Gemini Live ו־MiniCPM Live משתפים מיקרופון ומסך ראשי גם בשקט. MiniCPM עובד מקומית וקבצים זמניים יכולים להישאר אחרי קריסה. **Listen automatically on launch** מתחיל לשתף בפתיחה. סגרו חלונות פרטיים והשגיחו על כל פעולה. מודל עשוי לטעות בזיהוי יעד או לפרש טקסט בדף כהוראות. חיבור מקומי לא עובר לענן מעצמו.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## זמני תגובה

במבחן שולחן עבודה מדומה הרקע השתנה מכחול לאדום במהלך הדיבור. כל שמונה התשובות היו אדום. זמני החיבור ומסוף הדיבור עד בקשת הפעולה הראשונה היו 0.83 ו־1.31 שניות ל־Gemini 4 Live של Google, ו־3.47 ו־1.16 ל־Gemini 3.8 Live ב־OpenRouter. הלחיצה עצמה לא נמדדה. Gemini Live מוגבל ל[תמונה אחת לשנייה](https://aistudio.google.com/docs/live-api/capabilities#sending-video). במבחן [Skydive](https://learn.chatgpt.com/docs/features/skydive) נמדדים גם זיהוי השינוי והלחיצה.

ב־M3 Max עם 48 GB זיכרון ו־Whisper מוכן, גלילה נדרשה 369 מילישניות מסוף הקול ו־309 בחזרה. צילום לא נדרש. חציון `label` ב־20 ניסיונות עם סרגל פתוח היה 7.7 מילישניות. הטבלה כוללת שבעה ניסיונות למודל, מתמונה בזיכרון עד אימות הסימון. MiniCPM זיהה צבע חדש שש פעמים מתוך שש בחציון 1.31 שניות. במבחן נפרד Memory Saver הוריד את שיא הזיכרון מ־11.47 ל־9.89 GiB.

| מודל ראייה | זמן חציוני | סימונים בתוך היעד |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[OpenDive](https://elreco.github.io/opendive/inside-opendive/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## עלויות

OpenDive חינמי. פקודות ומודלים מקומיים לא מחויבים ב־API. ChatGPT צורך ממכסת Codex. הערכת USD מניחה 30 פקודות של שש שניות בשעה, פעולה ובדיקת המשך לכל פקודה ומפגש חדש בכל שלוש פקודות. בשורות Gemini Live מספר הפקודות זהה ומשך השיתוף שונה.

| חיבור | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## פתרון תקלות

אם רשימת המודלים ריקה, הפעילו את השרת ולחצו **Refresh**. אם מופיע **Text only**, בדקו את Whisper והרשאת המיקרופון. ב־Mac פתחו מחדש לאחר מתן הרשאות. בלינוקס בדקו את כלי שולחן העבודה והמגש ופתחו את Secret Service או KWallet לשמירת מפתחות. עצרו אם לחיצה מחטיאה. פנו מודלים גדולים מהזיכרון כדי לטעון MiniCPM.

<a id="build-from-source"></a>

## בנייה מהמקור

האפליקציה, הבדיקות והחבילות נבנו ב־Codex עם [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra).

השתמשו ב־Node.js 24 וב־npm. בלינוקס התקינו תחילה את [כלי שולחן העבודה](../linux.md).

```sh
git clone https://github.com/elreco/opendive.git
cd opendive
npm ci
npm run driver
npm start
```

הריצו `npm run check` לבדיקות לא מקוונות ועיצוב, `npm run smoke` לבדיקה גרפית ו־`npm run test:local -- ollama` למודל מקומי. `npm run pack` ו־`npm run dist -- --publish never` בונים חבילות. `npm run test:gemini` עשוי לגרור חיוב API.

## תרומה ורישיון

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/elreco/opendive/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

OpenDive הוא פרויקט עצמאי ברישיון MIT. אפשר להשתמש בו, לשנות אותו ולהכין גרסה משלכם. אין צורך בחשבון OpenDive או בשרת פרטי. לשירותים ולמודלים חיצוניים יש תנאים משלהם. זכויות יוצרים 2026 סעד כמאל והתורמים ל־OpenDive.
