Linux desktop setup
Linux voice control on X11, GNOME and Hyprland | OpenDive
Choose an OpenDive Linux build and check X11 or Wayland support. Find the capture and input requirements for GNOME, Hyprland, niri and Sway.

Choose the [Linux AppImage or tar.gz](../../download/#linux) for your processor. OpenDive needs a graphical desktop session. On Wayland, the compositor determines which actions are available.

In standard mode, both local and model-requested input go through [Cua Driver](../desktop-control/). Your compositor determines which actions are available.

## Identify your desktop

Run these read-only commands in a terminal inside the desktop session.

```sh
uname -m
echo "$XDG_SESSION_TYPE"
echo "$XDG_CURRENT_DESKTOP"
```

Use x64 for `x86_64` and ARM64 for `aarch64`. Keep the AppImage in a writable folder if you want to use its update feature. Update the archive manually.

## Which session do you use?

- **X11.** Desktop input uses the bundled Cua Driver. Start with one active display and run OpenDive as your regular user.
- **GNOME on Wayland.** Check [desktop portal requirements](https://github.com/elreco/opendive/blob/main/docs/linux.md#gnome-on-wayland). Screen capture and remote desktop input can require separate permissions.
- **Hyprland.** Enable XWayland and use one active display and check the [capture tools and shortcut configuration](https://github.com/elreco/opendive/blob/main/docs/linux.md#3-set-up-shortcuts-on-omarchy).
- **niri or Sway.** The opt-in [local command mode](https://github.com/elreco/opendive/blob/main/docs/linux.md#niri-and-sway) is experimental and limited to four commands. This mode uses `wlrctl` for scrolling and `grim` with `wl-copy` for screenshots. Voice and AI requests are disabled.

## Test each permission separately

Choose **Skip for now** and type `label Hello` to test the overlay. On supported full desktop sessions, move the pointer over a long test page and try `scroll down`. Check screen capture separately in **Settings → Permissions** before connecting a model. If the bar responds but the page stays still, check focus and input access first.

[Linux installation and troubleshooting](https://github.com/elreco/opendive/blob/main/docs/linux.md) · [Set up local speech](../offline/)
