-- Copy the lines you want into ~/.config/hypr/bindings.lua.
-- Change the chords if your keymap already uses them.
o.bind("SUPER + ALT + O", "Open OpenDive", "opendive")
o.bind("SUPER + ALT + ESCAPE", "Stop OpenDive", "opendive --stop")

hl.window_rule({
    name = "opendive-bar",
    match = { title = "^OpenDive$" },
    float = true,
    pin = true,
    move = { "monitor_w * 0.5 - window_w * 0.5", 40 },
})
hl.window_rule({
    name = "opendive-annotations",
    match = { title = "^OpenDive Overlay$" },
    float = true,
    no_focus = true,
    no_initial_focus = true,
    move = { 0, 0 },
    size = { "monitor_w", "monitor_h" },
})
