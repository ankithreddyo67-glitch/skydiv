// Keep the interactive app and the opt-in provider checks on the same adapters.
function clientFor(provider, audioEnabled) {
  switch (provider) {
    case "api":
      return require("./realtime");
    case "gemini":
    case "routerlive":
      return require("./gemini").Gemini;
    case "ollama":
    case "studio":
      return require("./local-vision");
    case "minicpm":
      return require("./minicpm");
    case "chatgpt":
      return require("./codex").Subscription;
    case "openrouter":
      return audioEnabled === true
        ? require("./openrouter").OpenRouter
        : require("./openrouter").RouterText;
    case "trustedrouter":
      return require("./trustedrouter").TrustedRouter;
    case "vercel":
      return require("./vercel").Vercel;
    case "custom":
      return require("./vercel").CustomGateway;
    case "deepseek":
      return require("./deepseek").DeepSeek;
    default:
      throw Error("Unknown connection.");
  }
}

function createAgent(key, cua, options) {
  const { provider } = options;
  const Client = clientFor(provider, options.audioEnabled);
  const local = ["minicpm", "ollama", "studio"].includes(provider);
  return new Client(key, {
    ...options,
    nativeCatalog: local
      ? undefined
      : require("./driver-tools").catalog(
          cua,
          ["gemini", "routerlive"].includes(provider),
          undefined,
          options.bound,
          options.autoBrowser,
        ),
  });
}
module.exports = { createAgent };
