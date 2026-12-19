[← Sprachen](README.md) · Deutsch · [English](../../README.md)

# OpenDive — Die beste Open-Source-Alternative zu OpenAI Skydive

<p align="center">
  <a href="https://elreco.github.io/opendive/"><img src="../banner.png" width="600" alt="OpenDive"></a>
</p>

**OpenDive ist ein kostenloser KI-Agent für macOS, Windows und Linux.** Sag oder schreib ihm, welche Apps er öffnen, wo er klicken und was er in einzelne Fenster eingeben soll. Nutze [ChatGPT](#models) über Codex oder [Gemini Live](#models). Mit [Ollama](#local) und [Whisper](#local) kannst du offline arbeiten.

**[Download](#install)** · [Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo) · [Erste Schritte](#start) · [OpenDive und OpenAI Skydive im Vergleich](#compare)

<p align="center">
  <a href="https://elreco.github.io/opendive/#demo"><img src="../demo/opendive.gif" width="640" alt="Amazon · OpenDive · 28 s"></a>
</p>

[▶ Amazon · OpenDive · 28 s](https://elreco.github.io/opendive/#demo)  ·  [♫ OpenDive Sessions · 16 s](https://elreco.github.io/opendive/#mix)

[Lokale Befehle](#commands) · [Anbieter und Modelle](#models) · [Offline arbeiten](#local) · [Wie schnell reagiert OpenDive?](#latency) · [Kosten](#cost) · [Aus dem Quellcode starten](#build-from-source)

<a id="install"></a>

## Download

[↓ OpenDive · Windows / macOS / Linux](https://elreco.github.io/opendive/download/) · [GitHub · ZIP](https://github.com/elreco/opendive/archive/refs/heads/main.zip) · [Aus dem Quellcode starten](#build-from-source) · [Linux / Omarchy](../linux.md)

Im Standardmodus startet ausschließlich [Cua Driver](../cua-driver.md) die Anwendungen und steuert Maus und Tastatur. Das gilt für lokale Befehle und KI-Aktionen.

[X11](../linux.md) · [Omarchy / Hyprland](../linux.md#3-set-up-shortcuts-on-omarchy) · [niri / Sway](../linux.md#niri-and-sway)

[GNOME / Wayland · Aus dem Quellcode starten](../linux.md#gnome-on-wayland)

Unter Windows, auf dem Mac und im Linux-AppImage findest du **Check for Updates** im Infobereich oder in **Settings → Preferences**. Auf Wunsch prüft OpenDive GitHub täglich. Das tar.gz-Archiv aktualisierst du selbst.

**Windows** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Wähle auf dem Mac **Settings → Permissions → Microphone → Allow**. Falls du den Zugriff abgelehnt hast, aktiviere OpenDive in **Privacy & Security → Microphone**. Beende und öffne die App erneut.

## OpenDive · ▶

| [**Amazon · OpenDive · 28 s**](https://elreco.github.io/opendive/#demo) · [MP4](https://elreco.github.io/opendive/demo/orders.mp4) | [**OpenDive Sessions · 16 s**](https://elreco.github.io/opendive/#mix) · [MP4](https://elreco.github.io/opendive/demo/mix.mp4) |
| --- | --- |
| [![Amazon · OpenDive](../demo/orders-preview.jpg)](https://elreco.github.io/opendive/#demo) | [![OpenDive Sessions](../demo/mix-preview.jpg)](https://elreco.github.io/opendive/#mix) |

<a id="start"></a>

## Erste Schritte

Wähle zum Testen ohne Konto **Skip for now**, tippe `label Hallo` ein und drücke <kbd>Enter</kbd>. Der Gruß erscheint kurz. Mit `open downloads` öffnest du deinen Download-Ordner.

1. **Settings → Connection**. Mit einem Schlüssel für Google AI Studio schlägt OpenDive Gemini 4 Live vor. Auch eine bestehende ChatGPT-Anmeldung über Codex wird erkannt. Für Sprache achte auf **Voice** oder **Live audio + video**.
2. **Continue → Check all permissions**. Prüfe unter **Permissions** die Einträge **Desktop control** (auf dem Mac **Accessibility**) und **Screen capture**. **Microphone** brauchst du nur zur Sprachsteuerung. Cloud-Dienste können Bildschirminhalte und Ton empfangen. Starte die App auf dem Mac neu, wenn du dazu aufgefordert wirst. Windows sperrt den Zugriff auf Fenster mit Administratorrechten. Unter Linux prüft OpenDive die installierten Werkzeuge.
3. **Start listening** / **Use text only**. Wähle Sprache oder Text. Bei Textmodellen klicke auf **Save changes**. Anbieter und Modell stehen unter dem Eingabefeld.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Show OpenDive** · **Preferences**. Öffne die Leiste per Tastenkürzel oder über das Symbol im Infobereich. Sie weicht während der Aktion aus. Dein Kürzel steht in den Einstellungen.

> [!IMPORTANT]
> **Stop** beendet die Sitzung. Wenn globale Tastenkürzel funktionieren, drücke innerhalb einer Sekunde zweimal <kbd>Esc</kbd>, um auch die Leiste auszublenden.
>
> Gemini Live und MiniCPM Live erhalten Ton und Hauptbildschirm auch in Sprechpausen. MiniCPM verarbeitet beides lokal. Bei **Listen automatically on launch** beginnt die Freigabe beim Start. Schließe vorher private Fenster. [SECURITY.md](../../SECURITY.md)

### OpenDive auf Deutsch nutzen

Wähle unter **Settings → Connection → Language** Deutsch und probiere `Scroll nach unten`. Die Spracherkennung hängt vom Modell ab. Mit **Automatic** kannst du zwischen Sprachen wechseln. Für Offline-Spracherkennung brauchst du die mehrsprachige Version von Whisper. [Whisper](../benchmarks/whisper.md)

`Scrolle nach unten` · `Scrolle nach oben` · `Öffne den Taschenrechner` · `Öffne den Browser`

| Befehl | Spracheingabe |
| --- | --- |
| ![Befehl](../screenshots/command.png) | ![Spracheingabe](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |
| ![Change request](../screenshots/steer.png) | ![Simulate actions](../screenshots/simulation.png) |

[Session activity](../screenshots/activity.png) · [OpenDive 1.9.11](https://github.com/elreco/opendive/releases/tag/v1.9.11) · [Microsoft Store](https://apps.microsoft.com/detail/9PC95D0GF9H9)

[Language](../screenshots/languages.png) · [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

<a id="commands"></a>

## Lokale Befehle

Beende laufende Freigaben mit **Stop**. Gib jeweils einen Befehl ein. Erkannte Befehle laufen lokal. Andere Anfragen können an den gewählten Anbieter gehen.

| Befehl | Ergebnis |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Öffnet Rechner, Dateimanager oder Browser. |
| `scroll down` · `scroll up 400` | Scrollt unter dem Mauszeiger. |
| `click` · `type Hello` | Klickt an der Mausposition oder schreibt „Hello“ ins aktive Fenster. |
| `press primary+a` | Markiert alles mit ⌘A oder Strg+A. |
| `label Look here` | Blendet kurz einen Hinweis ein. |
| `screenshot` | Ersetzt den Inhalt der Zwischenablage durch einen Screenshot. |
| `record 3` | Speichert ein stummes WebM in Videos oder Filme. Möglich sind 1 bis 15 Sekunden. |

Du kannst auch diese englischen Kurzbefehle nutzen. [`open downloads` · `next tab` · `zoom in` · `a little more`](../commands.md)

<a id="compare"></a>

## OpenDive und OpenAI Skydive im Vergleich

| | OpenDive | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Download | [macOS · Windows · Linux](#install) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Anbieter und Modelle | [ChatGPT · Gemini Live · OpenRouter](#models) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Kosten](#cost) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Brauche ich ChatGPT?** Nein. Die integrierten Befehle funktionieren ohne Konto. Für Cloud-Dienste können zusätzliche Kosten anfallen.

**Funktioniert die Sprachsteuerung offline?** Ja. Lade ein Bildanalysemodell und die mehrsprachige Version von Whisper herunter. Starte beide auf deinem Rechner und schalte die Cloud-Funktionen von Ollama aus. [Offline arbeiten](#local)

**Was kann ich OpenDive sagen?** „Zeig mir die Taste zum Stummschalten.“

[OpenDive vs. OpenAI Skydive (English)](../../README.md#opendive-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="models"></a>

## Anbieter und Modelle

| **Settings → Connection** | Zugang und Modell | Funktionsweise |
| --- | --- | --- |
| ChatGPT · Codex | [Codex CLI](https://developers.openai.com/codex/cli/) · `codex login` | Sendet nach der Sprechpause einen Audioclip und einen Screenshot. Nutzt das Kontingent deines ChatGPT-Abos. |
| Gemini Live · Google AI Studio | [Google AI Studio](https://aistudio.google.com/apikey) · `gemini-4-live` | Überträgt Ton und Bild. Im Textmodus nur Bilder bei Bedarf. |
| Gemini Live · OpenRouter | [OpenRouter](https://openrouter.ai/settings/keys) · `google/gemini-3.8-live` | Benötigt Echtzeitzugriff (Alpha). |
| OpenAI API · Realtime | [OpenAI](https://platform.openai.com/api-keys) · `gpt-realtime-2.1` | Audio und Screenshots beim Sprechen. Separate Abrechnung neben ChatGPT. |
| Vercel AI Gateway | [Vercel](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) · `google/gemini-4-neon-fast` | Whisper verarbeitet Audio lokal. Nur bei Modellanfragen werden Transkript und Screenshot gesendet. Das Standardmodell ist teurer. |
| OpenRouter API | [OpenRouter](https://openrouter.ai/settings/keys) · `google/gemini-4-neon` | Wähle ein Modell mit Bild- und Werkzeugunterstützung. Für Ton achte auf **Voice**. |
| [Ollama](https://ollama.com/download) | `127.0.0.1:11434` | Lokales Bildmodell, optional mit Whisper. |
| [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) | `127.0.0.1:8080` | Verwendet das in Studio geladene Bildmodell. |
| [MiniCPM Live](../local.md#minicpm-live) | `127.0.0.1:9060` | Lokaler Ton und ein Bild pro Sekunde. Antwortet nur in Textform. |

**ChatGPT**. Bei GPT-6.3 Astra verkürzen **Fast** und **Ultrafast** die Wartezeit am Satzende von 360 auf 260 ms. Das kann mehr Kontingent kosten. Wenn du beim Sprechen Pausen machst, wähle **Use Codex settings**.

Trage den Schlüssel in **Settings** ein oder setze vor dem Start eine Umgebungsvariable. `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY`, `OPENAI_API_KEY`.

<a id="local"></a>

## Offline arbeiten

**Ollama**. Schalte die Cloud-Funktionen aus, starte Ollama und lade das Modell herunter. Wähle es dann in **Settings → Connection** aus.

```sh
ollama pull qwen3-vl:2b-instruct
```

**MonstarX Studio**. Lade auf Mac oder Windows ein Bildmodell, schalte die Netzwerkfreigabe aus und klicke in OpenDive auf **Refresh**. In Studio 0.6.0 musst du **Memory Saver** für Bilder ausschalten. Im aktuellen Quellcode unterstützt das 10-GB-Profil Bilder mit passenden Qwen4-Gewichten. 5 GB reichen nur für Text.

**Whisper**. Für das mehrsprachige Modell `base` (148 MB) brauchst du Node.js 24, CMake, C++-Werkzeuge, curl und tar. Ich habe die Studio-Skripte auf Apple Silicon getestet. Für Windows und Linux stehen weitere Tests aus.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Lass den Server laufen. Klicke auf **Refresh** und prüfe, ob **Whisper ready** erscheint. Erkennt OpenDive einen lokalen Befehl, geht kein Screenshot ans Modell. [Whisper](../local.md#add-voice-with-whisper)

**MiniCPM Live**. Starte MiniCPM-o 4.5 im Studio-Ordner ohne Whisper oder ein zweites Modell. Es beantwortet Fragen zum Bildschirm. Zum Klicken und Tippen per Sprache nutze ein Bildmodell mit Whisper.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [MiniCPM Live](../local.md#minicpm-live)

<a id="latency"></a>

## Wie schnell reagiert OpenDive?

Während einer synthetischen Sprachaufnahme wechselte ich den Hintergrund von Blau zu Rot. Alle acht echten API-Aufrufe erkannten Rot, vier pro Modell. Die zweite Zeit misst den Median vom Ende der Aufnahme bis zur ersten angeforderten Aktion, vor dem Klick.

| Gemini Live | Verbindung | Sprachende → Aktion |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 s | **1.31 s** |
| Gemini 3.8 Live · OpenRouter | 3.47 s | **1.16 s** |

[OpenAI Skydive](https://learn.chatgpt.com/docs/features/skydive) · Ich habe keine öffentliche OpenAI-API für die komplette Sitzung gefunden. Gemini Live empfängt auch während der Aktionen Ton und bis zu ein Bild pro Sekunde. [Gemini Live](https://aistudio.google.com/docs/live-api/capabilities#sending-video)

Mit geladenem Whisper dauerte „Scroll down“ auf meinem M3 Max mit 48 GB ab Sprachende 369 und beim zweiten Mal 309 ms, ohne Screenshot. Bei sieben Bedienelementen maß ich die Zeit vom Bild im Speicher bis zur geprüften Markierung, einschließlich Fehlversuchen.

| Modell | Median | Treffer |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14 s** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

**MiniCPM Live**. Alle sechs Farbwechsel erkannt. Die Textantwort brauchte im Median 1,31 s. In einer anderen Sitzung senkte Memory Saver den Spitzenverbrauch von 11,47 auf 9,89 GiB.

[Architektur](https://elreco.github.io/opendive/inside-opendive/) · [Messmethode](../latency.md) · [Rohdaten](../benchmarks/)

<a id="cost"></a>

## Kosten

OpenDive ist kostenlos. Lokale Befehle und Modelle verursachen keine API-Kosten. Ich rechne mit 30 Sprachbefehlen zu je sechs Sekunden pro Stunde, einer Aktion und einer Rückfrage pro Befehl und einer neuen Sitzung nach jeweils drei Befehlen.

| API · USD | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

Bei Gemini Live unterscheidet sich nur die Dauer der Bildschirm- und Mikrofonfreigabe. [Preise und Annahmen](../costs.md)

## Fehler beheben

- Fehlt die Leiste, nutze **Show OpenDive** und prüfe das Kürzel. Unter Hyprland richte auch `opendive --stop` ein.
- Wenn Klicks fehlschlagen, teste ein normales Fenster und prüfe **Permissions**. Starte die Mac-App nach der Freigabe neu.
- Bei leerer Liste Server starten, Bildmodell laden und **Refresh** anklicken.
- Bei reiner Texteingabe prüfe Modell und **Microphone**. Für Deutsch brauchst du bei Whisper `base` statt `base.en`.

<a id="build-from-source"></a>

## Aus dem Quellcode starten

Die App, Tests und Installationspakete wurden mit [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) in Codex erstellt.

Nutze Node.js 24 und npm. Installiere unter Linux zuerst die Desktop-Werkzeuge.

```sh
git clone https://github.com/elreco/opendive.git
cd opendive
npm ci
npm run driver
npm start
```

| Befehl | Ergebnis |
| --- | --- |
| `npm run check` | Prüft die Formatierung und führt Offline-Tests aus. |
| `npm run smoke` | Testet die Oberfläche mit synthetischen Daten. |
| `npm run test:gemini` | Misst die API-Latenz. Dabei können Kosten entstehen. [Gemini Live](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Testet das Modell mit Beispielbildern. [Ollama](../latency.md#local-models) |
| `npm run pack` · `npm run dist` | Erstellen den entpackten Programmordner oder die Pakete zur Verteilung. |

## Mitmachen und Lizenz

Nenne bei Fehlern Betriebssystem, Befehl und Ergebnis. Entferne Schlüssel und persönliche Daten. [Fehler melden](https://github.com/elreco/opendive/issues/new?template=bug.yml) · [CONTRIBUTING.md](../../CONTRIBUTING.md)

Die MIT-Lizenz erlaubt dir, OpenDive zu nutzen, anzupassen und als eigene Version weiterzugeben. Du brauchst kein OpenDive-Konto. Für externe Dienste und Modelle gelten eigene Bedingungen. [MIT](../../LICENSE) · [Bildnachweise](../../demo/README.md#credits)
