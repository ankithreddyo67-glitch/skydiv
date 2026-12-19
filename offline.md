Offline voice control with Ollama and Whisper
Offline voice control with Ollama and Whisper | OpenDive
Set up local vision and speech recognition for OpenDive. Check that screenshots and audio stay on your computer and test with the network disconnected.

For offline voice control, Whisper converts speech to text and a local vision model interprets the screen. OpenDive handles recognized shortcuts directly. You need internet access for the initial downloads.

Whisper transcribes speech. A local vision model can interpret the screen. The bundled [Cua Driver](../desktop-control/) carries out standard desktop input, including clicks and typing, without a cloud connection.

## 1. Check vision before adding voice

Install [Ollama](https://ollama.com/download) on the same computer, disable cloud features and start the local server. Download a vision model in a terminal.

```sh
ollama pull qwen3-vl:2b-instruct
```

In **Settings → Connection**, select **Ollama**, choose the installed model and save. With a visible menu on a test page, type “What options are in this menu?” A screen question exercises vision. A command like `scroll down` can succeed even when the vision model is unavailable.

## 2. Connect local speech recognition

Use the [Whisper server setup instructions](https://github.com/elreco/opendive/blob/main/docs/local.md#add-voice-with-whisper). The helper requires a separate build and model download. Its build instructions have been tested on Apple silicon. Windows and Linux builds may need extra setup.

Start the server, choose **Refresh** in OpenDive and check that Whisper is ready. Allow microphone access before starting voice. Try “scroll down” on a long page. If the transcription is wrong, check the selected language and microphone before changing your vision model.

## 3. Verify offline operation

Stop any hosted Live session. Disconnect from the network, keep the two local servers running, then repeat both the spoken shortcut and the screen question. If only the shortcut works, check the local model and screen permissions. If typing works but speech fails, check Whisper and microphone access.

## Does local Whisper make ChatGPT offline?

No. Local Whisper can keep the audio on your computer, but a request that needs ChatGPT can still send a transcript and a screenshot to the service. Pair Whisper with local vision for offline use. [Compare what each connection shares](../voice/).
