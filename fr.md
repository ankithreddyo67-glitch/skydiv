[← Langues](README.md) · [OpenDive en français](https://elreco.github.io/opendive/fr/) · [English](../../README.md)

# OpenDive · Piloter son ordinateur à la voix ou au clavier

<p align="center">
  <a href="https://elreco.github.io/opendive/"><img src="../banner.png" width="600" alt="OpenDive"></a>
</p>

**OpenDive est une alternative open source à OpenAI Skydive pour macOS, Windows et Linux.** L’application est gratuite. Demandez-lui à la voix ou par écrit d’ouvrir des applications, de cliquer ou de saisir du texte dans différentes fenêtres. Utilisez [ChatGPT](#models) via Codex ou choisissez [Gemini Live](#models). Avec [Ollama](#local) et [Whisper](#local), vous pouvez travailler hors ligne.

**[Téléchargement](#install)** · [Créer une note de frais depuis Amazon · 28 s](https://elreco.github.io/opendive/#demo) · [Premiers pas](#start) · [OpenDive et OpenAI Skydive](#compare)

<p align="center">
  <a href="https://elreco.github.io/opendive/#demo"><img src="../demo/opendive.gif" width="640" alt="Créer une note de frais depuis Amazon · 28 s"></a>
</p>

Dans cette démo illustrée, OpenDive écarte une commande annulée, ajoute deux achats livrés à une note de frais de 348 $ et prépare un courriel sans l’envoyer.

[Commandes locales](#commands) · [Connexions et modèles](#models) · [Utilisation hors ligne](#local) · [Temps de réponse](#latency) · [Coûts](#cost) · [Lancer depuis les sources](#build-from-source)

<a id="install"></a>

## Téléchargement

[↓ OpenDive · Windows / macOS / Linux](https://elreco.github.io/opendive/download/) · [GitHub · ZIP](https://github.com/elreco/opendive/archive/refs/heads/main.zip) · [Lancer depuis les sources](#build-from-source) · [Linux / Omarchy](../linux.md)

En mode standard, seul [Cua Driver](../cua-driver.md) lance les applications et pilote la souris et le clavier, que la commande soit reconnue localement ou proposée par l’IA. OpenDive gère les autorisations, les captures, la voix et les raccourcis vers les dossiers. En mode expérimental niri/Sway, le défilement passe par `wlrctl`.

[X11](../linux.md) · [Omarchy / Hyprland](../linux.md#3-set-up-shortcuts-on-omarchy) · [niri / Sway](../linux.md#niri-and-sway)

[GNOME / Wayland · Lancer depuis les sources](../linux.md#gnome-on-wayland)

Sous Windows, sur Mac et avec l’AppImage Linux, choisissez **Check for Updates** dans la zone de notification ou dans **Settings → Preferences**. La vérification quotidienne sur GitHub est facultative. Mettez à jour le fichier tar.gz manuellement.

**Windows** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Sur Mac, ouvrez **Settings → Permissions → Microphone** et cliquez sur **Allow**. Si vous avez refusé l’accès, activez OpenDive dans **Privacy & Security → Microphone**, quittez l’application et relancez-la.

## OpenDive · Démos illustrées

| [**Créer une note de frais depuis Amazon · 28 s**](https://elreco.github.io/opendive/#demo) · [MP4](https://elreco.github.io/opendive/demo/orders.mp4) | [**Piloter un lecteur de musique · 16 s**](https://elreco.github.io/opendive/#mix) · [MP4](https://elreco.github.io/opendive/demo/mix.mp4) |
| --- | --- |
| [![Créer une note de frais depuis Amazon](../demo/orders-preview.jpg)](https://elreco.github.io/opendive/#demo) | [![Piloter un lecteur de musique](../demo/mix-preview.jpg)](https://elreco.github.io/opendive/#mix) |

<a id="start"></a>

## Premiers pas

Sans compte, choisissez **Skip for now**, tapez `label Bonjour` et appuyez sur <kbd>Enter</kbd>. Le message s’affiche. Tapez `open downloads` pour ouvrir le dossier Téléchargements.

1. **Settings → Connection**. Avec une clé Google AI Studio, OpenDive propose Gemini 4 Live. Il reconnaît aussi votre session ChatGPT dans Codex. Pour parler, cherchez **Voice** ou **Live audio + video**.
2. **Continue → Check all permissions**. Dans **Permissions**, vérifiez **Desktop control** (**Accessibility** sur Mac) et **Screen capture**. **Microphone** est facultatif. Les services cloud peuvent recevoir des captures d’écran et du son. Sur Mac, relancez l’application si nécessaire. Sous Windows, les fenêtres lancées en tant qu’administrateur sont inaccessibles. Sous Linux, OpenDive vérifie les outils installés.
3. **Start listening** / **Use text only**. Choisissez la voix ou le texte. Pour un modèle texte, cliquez sur **Save changes**. Le fournisseur et le modèle s’affichent sous le champ de saisie.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Show OpenDive** · **Preferences**. Utilisez le raccourci ou l’icône de la zone de notification. La barre s’écarte pendant l’action. Vérifiez le raccourci dans les préférences.

> [!IMPORTANT]
> **Stop** termine la session. Avec les raccourcis globaux, deux pressions sur <kbd>Esc</kbd> en une seconde masquent aussi la barre.
>
> Gemini Live et MiniCPM Live reçoivent le son et l’écran principal même pendant les silences. MiniCPM les traite sur place. Avec **Listen automatically on launch**, le partage commence au lancement. Fermez vos fenêtres privées. [SECURITY.md](../../SECURITY.md)

### Garder la main pendant une tâche

- **Simulate actions** dans **Settings → Preferences** montre les premières actions proposées sans les exécuter. Désactivez l’option pour agir. Le modèle distant peut quand même recevoir des captures et facturer la demande.
- **Change request** interrompt les étapes en attente pour permettre de corriger une demande écrite ou transcrite. Les actions déjà effectuées restent en place.
- Si une fenêtre change avant un clic, OpenDive peut réexaminer l’écran et revoir son plan. Si le clic a pu partir, vérifiez le résultat avant de réessayer.
- **Session activity** affiche les étapes des 50 dernières demandes, leur durée et les données de consommation que le fournisseur a transmises. L’historique s’efface à la fermeture de l’application.

### Utiliser OpenDive en français

Dans **Settings → Connection → Language**, choisissez le français et essayez `Fais défiler vers le bas`. La reconnaissance vocale dépend du modèle. Laissez **Automatic** pour alterner entre plusieurs langues. Hors ligne, installez la version multilingue de Whisper. [Whisper](../benchmarks/whisper.md)

`Défile vers le bas` · `Défile vers le haut` · `Ouvre la calculatrice` · `Ouvre le navigateur`

| Commande | À la voix |
| --- | --- |
| ![Commande](../screenshots/command.png) | ![À la voix](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |
| ![Change request](../screenshots/steer.png) | ![Simulate actions](../screenshots/simulation.png) |

[Session activity](../screenshots/activity.png) · [OpenDive 1.9.11](https://github.com/elreco/opendive/releases/tag/v1.9.11) · [Microsoft Store](https://apps.microsoft.com/detail/9PC95D0GF9H9)

[Language](../screenshots/languages.png) · [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

<a id="commands"></a>

## Commandes locales

Cliquez sur **Stop** pour terminer le partage en direct. Saisissez une commande à la fois. Une demande non reconnue peut être transmise au fournisseur choisi.

| Commande | Résultat |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Ouvre la calculatrice, le gestionnaire de fichiers ou le navigateur. |
| `scroll down` · `scroll up 400` | Fait défiler le contenu sous le pointeur. |
| `click` · `type Hello` | Clique à l’emplacement du pointeur ou écrit « Hello » dans la fenêtre active. |
| `press primary+a` | Sélectionne tout avec ⌘A ou Ctrl+A. |
| `label Look here` | Affiche une étiquette quelques secondes. |
| `screenshot` | Remplace le contenu du presse-papiers par une capture d’écran. |
| `record 3` | Enregistre une vidéo WebM sans son dans Vidéos ou Films, de 1 à 15 secondes. |

Essayez aussi ces commandes en anglais. [`open downloads` · `next tab` · `zoom in` · `a little more`](../commands.md)

<a id="compare"></a>

## OpenDive et OpenAI Skydive

| | OpenDive | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Téléchargement | [macOS · Windows · Linux](#install) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Connexions et modèles | [ChatGPT · Gemini Live · OpenRouter](#models) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Coûts](#cost) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Ai-je besoin de ChatGPT ?** Non. Les commandes intégrées fonctionnent sans compte. Les services en ligne peuvent être payants.

**La commande vocale fonctionne-t-elle hors ligne ?** Oui. Téléchargez un modèle de vision et la version multilingue de Whisper. Exécutez les deux sur votre ordinateur et désactivez les fonctions cloud d’Ollama. [Utilisation hors ligne](#local)

**Que puis-je demander à OpenDive ?** « Montre-moi le bouton pour couper le micro. »

[OpenDive vs. OpenAI Skydive (English)](../../README.md#opendive-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="models"></a>

## Connexions et modèles

| **Settings → Connection** | Accès et modèle | Fonctionnement |
| --- | --- | --- |
| ChatGPT · Codex | [Codex CLI](https://developers.openai.com/codex/cli/) · `codex login` | À la pause, envoie le court extrait audio et une capture. Utilise le quota de votre forfait ChatGPT. |
| Gemini Live · Google AI Studio | [Google AI Studio](https://aistudio.google.com/apikey) · `gemini-4-live` | Transmet le son et l’image. En mode texte, les images sont envoyées à la demande. |
| Gemini Live · OpenRouter | [OpenRouter](https://openrouter.ai/settings/keys) · `google/gemini-3.8-live` | Nécessite l’accès temps réel (alpha). |
| OpenAI API · Realtime | [OpenAI](https://platform.openai.com/api-keys) · `gpt-realtime-2.1` | Audio en continu et captures pendant la parole. Facturation distincte de ChatGPT. |
| Vercel AI Gateway | [Vercel](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) · `google/gemini-4-neon-fast` | Whisper traite l’audio localement. Si le modèle est sollicité, il reçoit la transcription et la capture. Le modèle par défaut coûte plus cher. |
| OpenRouter API | [OpenRouter](https://openrouter.ai/settings/keys) · `google/gemini-4-neon` | Choisissez un modèle acceptant images et outils. Cherchez **Voice** pour le son. |
| [Ollama](https://ollama.com/download) | `127.0.0.1:11434` | Modèle visuel local, Whisper en option. |
| [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) | `127.0.0.1:8080` | Utilise le modèle visuel chargé dans Studio. |
| [MiniCPM Live](../local.md#minicpm-live) | `127.0.0.1:9060` | Audio local et une image par seconde. Réponses écrites uniquement. |

**ChatGPT**. Avec GPT-6.3 Astra, **Fast** et **Ultrafast** réduisent la pause de fin de phrase de 360 à 260 ms et peuvent consommer plus de quota. Si vous faites des pauses, essayez **Use Codex settings**.

Saisissez la clé dans **Settings** ou définissez une variable d’environnement avant le lancement. `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY`, `OPENAI_API_KEY`.

<a id="local"></a>

## Utilisation hors ligne

**Ollama**. Désactivez les fonctions cloud, lancez Ollama et téléchargez le modèle. Sélectionnez-le ensuite dans **Settings → Connection**.

```sh
ollama pull qwen3-vl:2b-instruct
```

**MonstarX Studio**. Sur Mac ou Windows, chargez un modèle visuel, désactivez le partage réseau puis cliquez sur **Refresh** dans OpenDive. Avec Studio 0.6.0, désactivez **Memory Saver** pour les images. Les sources récentes proposent un profil de 10 Go compatible avec certaines versions de Qwen4. Le profil de 5 Go est réservé au texte.

**Whisper**. Pour le modèle multilingue `base` (148 Mo), prévoyez Node.js 24, CMake, les outils C++, curl et tar. J’ai testé ces scripts de Studio sur Apple Silicon. Les versions Windows et Linux nécessitent encore des tests.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Laissez le serveur actif. Cliquez sur **Refresh** et vérifiez que **Whisper ready** apparaît. Une commande locale reconnue s’exécute sans envoyer l’écran au modèle. [Whisper](../local.md#add-voice-with-whisper)

**MiniCPM Live**. Depuis le dossier Studio, lancez MiniCPM-o 4.5 sans Whisper ni autre modèle. Il répond aux questions sur l’écran. Pour cliquer ou écrire à la voix, choisissez un modèle visuel avec Whisper.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [MiniCPM Live](../local.md#minicpm-live)

<a id="latency"></a>

## Temps de réponse

Pendant une demande en voix de synthèse, j’ai changé le fond bleu en rouge. Les huit appels réels aux API, quatre par modèle, ont identifié le rouge. Le second délai médian va de la fin de la voix à la demande d’action, avant le clic.

| Gemini Live | Connexion | Fin de la voix → action |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 s | **1.31 s** |
| Gemini 3.8 Live · OpenRouter | 3.47 s | **1.16 s** |

[OpenAI Skydive](https://learn.chatgpt.com/docs/features/skydive) · Je n’ai pas trouvé d’API publique d’OpenAI reproduisant la session complète. Gemini Live accepte le son et les images pendant les actions, à raison d’une image par seconde au maximum. [Gemini Live](https://aistudio.google.com/docs/live-api/capabilities#sending-video)

Sur mon M3 Max de 48 Go avec Whisper déjà chargé, « Scroll down » a pris 369 puis 309 ms après la fin de la voix, sans capture. Pour sept commandes à repérer, j’ai mesuré le délai entre l’image en mémoire et la validation du point, erreurs comprises.

| Modèle | Médiane | Points corrects |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14 s** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

**MiniCPM Live**. Le modèle a identifié le changement de couleur six fois sur six. La réponse écrite a pris 1,31 s en médiane. Dans une autre session, Memory Saver a réduit le pic de 11,47 à 9,89 Gio.

[Architecture](https://elreco.github.io/opendive/inside-opendive/) · [Méthode](../latency.md) · [Données](../benchmarks/)

<a id="cost"></a>

## Coûts

L’application est gratuite. Les commandes et modèles locaux ne consomment pas de crédits API. J’ai compté 30 demandes de six secondes par heure, une action et un suivi par demande, puis une nouvelle session toutes les trois demandes.

| API · USD | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

Les deux lignes Gemini Live diffèrent uniquement par la durée du partage du son et de l’écran. [Tarifs et hypothèses](../costs.md)

## Dépannage

- Si la barre reste invisible, utilisez **Show OpenDive** et vérifiez le raccourci. Sous Hyprland, configurez aussi `opendive --stop`.
- Si les clics échouent, essayez une fenêtre ordinaire et vérifiez **Permissions**. Sur Mac, relancez l’application après autorisation.
- Si la liste est vide, démarrez le serveur, chargez un modèle visuel et cliquez sur **Refresh**.
- Si seul le texte fonctionne, vérifiez le modèle et **Microphone**. Pour le français, choisissez `base` plutôt que `base.en` dans Whisper.

<a id="build-from-source"></a>

## Lancer depuis les sources

L’application, les tests et les paquets ont été réalisés avec [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) dans Codex.

Utilisez Node.js 24 et npm. Sous Linux, installez d’abord les outils du bureau.

```sh
git clone https://github.com/elreco/opendive.git
cd opendive
npm ci
npm run driver
npm start
```

| Commande | Résultat |
| --- | --- |
| `npm run check` | Vérifie le formatage et lance les tests hors ligne. |
| `npm run smoke` | Teste l’interface avec des données simulées. |
| `npm run test:gemini` | Mesure la latence de l’API. Des frais peuvent s’appliquer. [Gemini Live](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Teste le modèle sur des captures d’exemple. [Ollama](../latency.md#local-models) |
| `npm run pack` · `npm run dist` | Créent l’application décompressée ou les fichiers à distribuer. |

## Contributions et licence

Pour signaler un problème, indiquez le système, la commande et le résultat. Retirez vos clés et données personnelles. [Signaler un problème](https://github.com/elreco/opendive/issues/new?template=bug.yml) · [CONTRIBUTING.md](../../CONTRIBUTING.md)

La licence MIT permet d’utiliser, de modifier et de diffuser votre version d’OpenDive. Aucun compte OpenDive n’est requis. Les services et modèles tiers ont leurs propres conditions. [MIT](../../LICENSE) · [Crédits](../../demo/README.md#credits)
