function updateScope(name) {
  workScope = name || "";
  taskStrip();
  refresh();
  resizeBar();
}
$("listWindows").onclick = async () => {
  $("listWindows").disabled = true;
  try {
    const rows = await dive.invoke("windows");
    const list = $("workWindow");
    list.replaceChildren(new Option("Foreground · Main screen", ""));
    if (workScope && !rows.some((w) => w.selected))
      list.add(new Option(workScope + " · unavailable", "missing", true, true));
    for (const w of rows)
      list.add(new Option(w.label, w.value, w.selected, w.selected));
    list.focus();
  } catch (e) {
    warning(message(e));
  } finally {
    $("listWindows").disabled = false;
  }
};
$("workWindow").onchange = async () => {
  const list = $("workWindow");
  list.disabled = true;
  try {
    await dive.invoke("windows", list.value);
  } catch (e) {
    warning(message(e));
    refreshActivity();
  } finally {
    list.disabled = false;
  }
};
let simulating = false,
  changing = false,
  editable = false;
function taskStrip() {
  const showEdit = editable && $("approval").hidden;
  $("taskStrip").hidden =
    !$("settings").hidden ||
    !(simulating || changing || showEdit || workScope || (busy && progress));
  $("taskMode").textContent = changing
    ? "Editing request"
    : simulating
      ? "Simulation · Preview only"
      : [
          workScope ? "Background · " + workScope : progress?.name,
          progress &&
            "Step " +
              progress.index +
              " · " +
              progress.action.replaceAll("_", " ") +
              (progress.state === "Verified" ? " ✓" : ""),
        ]
          .filter(Boolean)
          .join(" · ") || "In progress";
  $("taskMode").title = $("taskMode").textContent;
  $("editTask").hidden =
    !changing && !showEdit && (!(simulating || workScope) || busy || voice);
  $("editTask").textContent = changing
    ? "Cancel edit"
    : showEdit
      ? "Change request"
      : simulating
        ? "Exit simulation"
        : "Exit background";
}
$("editTask").onclick = () => {
  if (changing) dive.send("stop");
  else if (editable) dive.send("revise");
  else if (simulating) refreshActivity(false);
  else if (workScope) dive.invoke("windows", "").catch(fail);
};
$("autoBrowser").onchange = () => {
  $("debugNotice").hidden = !$("autoBrowser").checked;
  resizeBar();
};
$("temporaryBrowser").onclick = async () => {
  const btn = $("temporaryBrowser");
  btn.disabled = true;
  try {
    if (btn.dataset.open === "yes") await dive.invoke("windows", "");
    else await dive.invoke("temporaryBrowser");
    await refreshActivity();
  } catch (e) {
    warning(message(e));
  } finally {
    btn.disabled = false;
    resizeBar();
  }
};
function renderActivity({
  simulation,
  entries,
  scope,
  windowSupport,
  temporarySupport,
  temporary,
}) {
  workScope = scope || "";
  $("windowOptions").hidden = !windowSupport || !!temporary;
  $("browserOptions").hidden = !temporarySupport;
  const btn = $("temporaryBrowser");
  btn.dataset.open = temporary ? "yes" : "no";
  btn.hidden = !temporary && !!(simulation || scope);
  btn.textContent = temporary
    ? "Close temporary browser"
    : "Open temporary browser";
  $("temporaryHint").hidden = btn.hidden;
  const list = $("workWindow");
  list.replaceChildren(new Option("Foreground · Main screen", ""));
  if (workScope)
    list.add(new Option(workScope + " · background", "current", true, true));
  simulating = simulation;
  $("simulate").checked = simulation;
  $("activityCount").textContent = String(entries.length);
  $("activityList").replaceChildren();
  $("clearActivity").hidden = !entries.length;
  const line = (parent, tag, text) => {
    const node = document.createElement(tag);
    node.textContent = text;
    parent.append(node);
    return node;
  };
  if (!entries.length)
    line(
      $("activityList"),
      "p",
      "Actions will appear here as you use OpenDive.",
    );
  for (const task of entries) {
    const row = line($("activityList"), "details", "");
    const time = new Date(task.at).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const stats = [task.provider, time];
    if (task.elapsed != null)
      stats.push((task.elapsed / 1000).toFixed(1) + " s");
    if (task.firstDispatch != null)
      stats.push("First dispatch " + task.firstDispatch + " ms");
    const verified = task.steps.filter((s) => s.state === "Verified").length;
    const replans = task.steps.filter((s) => s.state === "Replanning").length;
    if (verified) stats.push(verified + " verified");
    if (replans) stats.push(replans + " replanned");
    if (task.discarded) stats.push(task.discarded + " skipped");
    if (task.tokens != null)
      stats.push(task.tokens.toLocaleString() + " tokens");
    if (task.usd != null) stats.push("$" + task.usd.toFixed(6));
    const header = line(
      row,
      "summary",
      task.status + " · " + task.steps.length + " steps",
    );
    line(header, "small", stats.join(" · "));
    for (const step of task.steps) {
      line(
        row,
        "p",
        "+" +
          (step.ms / 1000).toFixed(2) +
          " s · " +
          step.action.replaceAll("_", " ") +
          " · " +
          step.state +
          (step.reason ? " · " + step.reason : "") +
          (step.sequence
            ? " · " +
              (step.sequence.sent ?? "?") +
              "/" +
              step.sequence.total +
              " sent"
            : "") +
          (step.duration != null ? " · " + step.duration + " ms" : "") +
          (step.checkMs != null
            ? " (incl. " + step.checkMs + " ms preparation and approval)"
            : ""),
      );
    }
    if (task.hint) line(row, "p", task.hint);
    if (!task.steps.length) line(row, "p", "No desktop input.");
  }
  taskStrip();
}
async function refreshActivity(op) {
  $("simulate").disabled = true;
  try {
    renderActivity(await dive.invoke("activity", op));
  } catch (error) {
    $("simulate").checked = simulating;
    fail(error);
  } finally {
    $("simulate").disabled = false;
  }
}
$("simulate").onchange = () => refreshActivity($("simulate").checked);
$("clearActivity").onclick = () => refreshActivity("clear");
