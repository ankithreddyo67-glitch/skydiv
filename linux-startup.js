function isGnomeWayland(env) {
  return Boolean(
    env.WAYLAND_DISPLAY &&
    !env.HYPRLAND_INSTANCE_SIGNATURE &&
    (env.XDG_CURRENT_DESKTOP || "").split(":").includes("GNOME"),
  );
}

// Electron chooses Ozone before the main script runs. Switching after that
// point can leave Wayland surfaces with an X11 bitmap presenter.
function needsX11(env, args) {
  return Boolean(
    (env.HYPRLAND_INSTANCE_SIGNATURE || isGnomeWayland(env)) &&
    !args.includes("--stop") &&
    !args.some(
      (arg) =>
        arg === "--ozone-platform" || arg.startsWith("--ozone-platform="),
    ),
  );
}

module.exports = { isGnomeWayland, needsX11 };
