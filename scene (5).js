// Deterministic illustrated scenes. Everything is drawn locally at the final resolution.
const canvas = document.querySelector("canvas");
const c = canvas.getContext("2d", { alpha: false });
const cream = "#fffaf2",
  ink = "#301e2b",
  red = "#c83b20",
  peach = "#ffaf7d",
  muted = "#795e61";
const sky = document.querySelector("#sky"),
  logo = document.querySelector("#icon");
const clamp = (x) => Math.min(1, Math.max(0, x));
const ease = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
const phase = (t, a, b) => ease((t - a) / (b - a));
function group(x, y, scale, fn, angle = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.scale(scale, scale);
  fn();
  c.restore();
}
function paint(fill, stroke, width = 1) {
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  if (stroke) {
    c.lineWidth = width;
    c.strokeStyle = stroke;
    c.stroke();
  }
}
function rect(x, y, w, h, r, fill, edge, width) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  paint(fill, edge, width);
}
function circle(x, y, r, fill, edge, width) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  paint(fill, edge, width);
}
function line(x, y, x2, y2, stroke, w) {
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(x2, y2);
  paint(null, stroke, w);
}
function path(d, fill, edge, width) {
  const p = new Path2D(d);
  if (fill) {
    c.fillStyle = fill;
    c.fill(p);
  }
  if (edge) {
    c.lineWidth = width;
    c.strokeStyle = edge;
    c.stroke(p);
  }
}
function text(s, x, y, size, color = ink, weight = 600, align = "left") {
  c.font =
    weight === "italic"
      ? "italic " + size + "px Instrument"
      : weight + " " + size + "px DM";
  c.fillStyle = color;
  c.textAlign = align;
  c.fillText(s, x, y);
}
function grad(x, y, u, v, ...colors) {
  let g = c.createLinearGradient(x, y, u, v);
  colors.forEach((f, i) => g.addColorStop(i / (colors.length - 1), f));
  return g;
}
function shadow(fn) {
  c.save();
  c.shadowColor = "#250b2370";
  c.shadowOffsetY = 12;
  c.shadowBlur = 38;
  fn();
  c.restore();
}
function headphones() {
  byId("approvalCard").hidden = byId("hand").hidden = true;
  c.lineCap = "round";
  const arch = "M-65 25 C-98 -127 98 -127 65 25";
  path(arch, null, "#43282c", 19);
  path(
    arch,
    null,
    grad(-67, 0, 73, 4, "#9d7163", "#36212a", "#e9b395", "#613839"),
    13,
  );
  path(
    "M-68 -20 C-58 -106 58 -106 68 -20",
    null,
    grad(0, -85, 0, 20, "#ff9867", "#cb3e24", "#913329"),
    20,
  );
  for (const dir of [-1, 1])
    group(
      dir * 50,
      30,
      1,
      () => {
        rect(
          -24,
          -47,
          48,
          94,
          22,
          grad(-23, -10, 23, 26, "#744648", "#261929", "#714843"),
        );
        rect(
          -14 + (dir === 1 ? 0 : -26),
          -43,
          53,
          84,
          24,
          grad(-20, -38, 30, 20, "#ffdac1", "#ff7941", "#c54329", "#712a24"),
          "#f98f5b",
          2,
        );
        circle(dir * 14, -2, 21, "#a62b1970", "#f79e69", 1.5);
        circle(dir * 14, -2, 15, "#ff784e");
        line(dir * 14 - 4, -3, dir * 14 + 4, -3, "#ffe4be", 3);
        line(dir * 14 - 3, 3, dir * 14 + 3, 3, "#ffe4be", 2);
      },
      -dir * 0.24,
    );
}
function book() {
  group(
    0,
    0,
    1,
    () => {
      rect(-56, -76, 118, 162, 5, "#5a3842");
      rect(-55, -74, 114, 156, 3, cream);
      rect(-58, -80, 114, 156, 4, "#354c40");
      circle(0, -16, 33, "#ffc276");
      path("M-55 25L0 -29L55 25V68H-55Z", "#69795b");
      path("M-55 39L-12 8L22 23L54 -4V73H-55Z", "#203931");
      text("Wild Places", 0, -53, 22, cream, "italic", "center");
      text("VOL. 01", 0, 59, 12, cream, 600, "center");
    },
    -0.13,
  );
}
// Compose the shipped renderer markup in an isolated window without IPC.
const byId = (id) => document.getElementById(id);
let levels;
window.mountBar = async (html, speech) => {
  levels = speech;
  const ui = new DOMParser().parseFromString(html, "text/html");
  byId("desktopBar").replaceChildren(...ui.body.children);
  byId("go").hidden = byId("activeModel").hidden = true;
  for (const name of ["identity", "micToggle", "stop", "sharing"])
    byId(name).hidden = false;
  byId("identity").className = "listening";
  byId("sharingMode").textContent = "Snapshots";
  const review = byId("approvalCard").contentDocument;
  for (const [id, value] of Object.entries({
    title: "Review this action",
    action: "Type text",
    cancel: "Cancel",
    allow: "Allow once",
    shortcut: "Ctrl + Shift + Enter",
    note: "Check the active app before continuing. Esc cancels.",
  }))
    review.getElementById(id).textContent = value;
  await Promise.all([document.fonts.ready, review.fonts.ready]);
  return true;
};
function bar(t, command, answer, on, film) {
  const working = film === "orders" && !on && t < 24.9;
  const folded =
    film === "mix" && ((t >= 3.4 && t < 5.55) || (t >= 8.6 && t < 10.9));
  const review = working && !byId("approvalCard").hidden;
  byId("approval").hidden = !review;
  byId("command").classList.toggle("folded", folded);
  byId("expandBar").hidden = !folded;
  byId("compactText").textContent = "Snapshots";
  byId("desktopBar").style.width = (folded ? 286 : 452) + "px";
  byId("prompt").hidden = folded;
  byId("prompt").placeholder = command || "Ask OpenDive…";
  byId("response").hidden = review || !answer || folded;
  byId("answer").textContent = answer;
  byId("state").textContent = working ? "Working" : "Listening";
  const power = levels[film][Math.round(t * 24)] || 0;
  byId("sun").className = working ? "working" : "listening";
  byId("sun").style.transform = "scale(" + (1 + 0.11 * power) + ")";
  for (const [i, el] of [...byId("micLevel").children].entries()) {
    el.style.transform =
      "scaleY(" + (0.14 + power * (0.86 - 0.16 * Math.abs(i - 2))) + ")";
  }
}
// The studio story uses invented orders. All three applications render from
// the same records, including the spreadsheet formula and the draft total.
const orders = [
  {
    name: "Studio camera",
    price: 259,
    draw: camera,
    color: "#ffe2b7",
    date: "Dec 12",
  },
  {
    name: "Wild Places",
    price: 45,
    draw: book,
    color: "#f2eada",
    date: "Dec 14",
    cancelled: true,
  },
  {
    name: "Headphones",
    price: 89,
    draw: headphones,
    color: "#ffd7bf",
    date: "Dec 15",
  },
];
const delivered = orders.filter((order) => !order.cancelled);
const usd = (n) => "$" + n.toFixed(2);
const total = usd(delivered.reduce((sum, o) => sum + o.price, 0));
const paper = "#fffcf8",
  green = "#266148",
  edge = "#eadfd8",
  melon = "#ff9d67";

function camera() {
  rect(-80, -56, 32, 14, 4, "#352c37");
  rect(38, -59, 37, 17, 5, "#483943");
  for (let i = 0; i < 8; i++)
    line(43 + i * 4, -56, 43 + i * 4, -47, "#9f8275", 1);
  rect(
    -94,
    -47,
    188,
    109,
    14,
    grad(-94, 0, 94, 0, "#56434a", "#211d24", "#4d3940", "#28232e"),
  );
  rect(
    -94,
    -47,
    188,
    29,
    9,
    grad(-67, -48, 42, -19, "#9d837a", "#f9e3cd", "#c6aca3", "#f3dfc5"),
  );
  rect(-92, -26, 184, 8, 2, "#bfa393");
  rect(-87, -14, 35, 69, 9, "#433944");
  for (let i = 0; i < 8; i++)
    line(-82 + i * 3.5, -8, -82 + i * 3.5, 50, "#2b2530", 1);
  rect(-39, -42, 37, 17, 3, "#51444d");
  rect(-35, -39, 28, 10, 2, "#312e32");
  circle(70, 0, 6, "#ec582d");
  group(6, 10, 1, () => {
    circle(0, 4, 58, "#251b26");
    circle(
      0,
      0,
      55,
      grad(-45, -42, 29, 40, "#e7c596", "#332432", "#927267", "#211924"),
    );
    for (let i = 50; i > 37; i -= 3) circle(0, 0, i, "#261e2b", "#695252", 1);
    circle(
      0,
      0,
      35,
      grad(-18, -31, 17, 28, "#efab72", "#381b32", "#120d1b", "#775452"),
    );
    circle(0, 0, 23, "#201928", "#ab6e58", 1);
    circle(0, 0, 16, "#100e16");
    circle(-12, -13, 8, "#ffeac984");
    circle(8, 6, 3, "#fbdac5aa");
  });
}
function checkmark(x, y, r, fill = green) {
  circle(x, y, r, fill);
  group(x, y, r / 12, () => path("M-5 0L-1 4L6 -4", null, "white", 2.5));
}
function fade(alpha, draw) {
  if (alpha <= 0) return;
  c.save();
  c.globalAlpha *= clamp(alpha);
  draw();
  c.restore();
}
function cursor(t, points, taps = [], human = false) {
  let [at, x, y] = points[0];
  if (t < at) return;
  for (let i = 1; i < points.length; i++) {
    const [start, u, v] = points[i - 1],
      [end, a, b] = points[i];
    const p = phase(t, start, end);
    x = u + (a - u) * p;
    y =
      v +
      (b - v) * p -
      Math.sin(p * Math.PI) * Math.min(42, Math.abs(a - u) * 0.12);
    if (p < 1) break;
  }
  group(x, y, 1, () => {
    for (const tap of taps) {
      const f = clamp((t - tap) / 0.5);
      if (f)
        fade(1 - f, () =>
          circle(0, 0, 10 + 32 * f, null, human ? "white" : red, 4),
        );
    }
    c.save();
    c.shadowBlur = 6;
    c.shadowOffsetY = 3;
    c.shadowColor = "#29142977";
    if (human)
      path("M0 0L2 40L11 30L19 47L26 43L18 26L32 26Z", "#141219", "white", 3);
    else {
      path(
        "M0 0L12 -40 Q14 -45 16 -41L21 -24L38 -19Q43 -18 38 -15Z",
        grad(0, 0, 8, -39, "#ffba48", "#ff7035", "#e92740"),
        "white",
        3,
      );
      rect(33, -77, 151, 43, 21, ink, "#ffffffaa", 1.5);
      c.shadowColor = "transparent";
      c.drawImage(logo, 40, -73, 34, 34);
      text("OpenDive", 79, -48, 20, cream, 670);
    }
    c.restore();
  });
}
function pane(draw) {
  shadow(() => rect(79, 48, 1282, 487, 28, paper));
  c.save();
  rect(79, 48, 1282, 487, 28, paper);
  c.clip();
  draw();
  c.restore();
}
function traffic() {
  ["#fc775c", "#ffbe66", "#81cd95"].forEach((col, i) =>
    circle(115 + i * 23, 86, 7, col),
  );
}
function store(t) {
  pane(() => {
    rect(79, 48, 1282, 78, 0, ink);
    traffic();
    text("amazon", 211, 91, 36, "white", 780);
    path("M213 100Q277 122 343 96l-5 9M343 96l-12 0", null, "#ffb045", 4);
    rect(390, 64, 647, 46, 12, cream);
    text("Search Amazon", 410, 95, 22, muted, 500);
    rect(971, 64, 66, 46, 11, "#ffc467");
    circle(1000, 84, 9, null, ink, 3);
    line(1007, 91, 1015, 99, ink, 3);
    text("Returns & Orders", 1155, 95, 23, cream, 650, "center");
    path("M1276 76H1282L1289 94H1312L1317 81H1287", null, cream, 3);
    circle(1292, 102, 3, cream);
    circle(1310, 102, 3, cream);
    text("Your Orders", 122, 184, 40, ink, 750);
    text("3 orders   /   December", 1317, 180, 23, muted, 560, "right");
    orders.forEach((item, i) => {
      const x = 121 + 405 * i;
      const hit = phase(t, [3.2, 4.35, 5.6][i], [3.55, 4.7, 5.95][i]);
      const selected = !item.cancelled && hit > 0;
      const y = 216 - 6 * hit;
      fade(1 - (item.cancelled ? 0.51 * hit : 0), () => {
        rect(x, y, 387, 284, 21, "white", edge, 2);
        c.save();
        rect(
          x + 1,
          y + 1,
          385,
          146,
          [20, 20, 0, 0],
          grad(x, y, x + 380, y + 155, "#fff6ec", item.color),
        );
        c.clip();
        circle(x + 198, y + 152, 143, "#fff6e660");
        c.save();
        c.translate(x + 191, y + 126);
        c.scale(1, 0.12);
        circle(0, 0, 82, "#78262922");
        c.restore();
        group(
          x + 192,
          y + 77,
          0.78 + hit * 0.07,
          item.draw,
          -0.075 + 0.035 * Math.sin(t * 1.25 + i),
        );
        c.restore();
        text(item.name, x + 21, y + 191, 28, ink, 720);
        text(usd(item.price), x + 365, y + 191, 25, ink, 680, "right");
        const label = item.cancelled ? "Cancelled" : "Delivered";
        rect(
          x + 21,
          y + 213,
          135,
          44,
          22,
          item.cancelled ? "#f6e5df" : "#dff1e4",
        );
        text(
          label,
          x + 88,
          y + 243,
          21,
          item.cancelled ? red : green,
          680,
          "center",
        );
        text(item.date, x + 363, y + 242, 22, muted, 500, "right");
        if (selected)
          fade(hit, () => {
            rect(x, y, 387, 284, 21, null, "#d44a27", 3.5);
            checkmark(x + 347, y + 37, 19, red);
          });
      });
    });
  });
  fade(phase(t, 2.4, 2.65) - phase(t, 9.3, 9.7), () =>
    cursor(t, [
      [2.4, 608, 504],
      [3.22, 282, 455],
      [3.73, 282, 455],
      [4.35, 678, 455],
      [4.82, 678, 455],
      [5.6, 1096, 455],
      [6.3, 1096, 455],
      [7.3, 1090, 351],
    ]),
  );
}
function sheet(t) {
  const list = delivered.map((o) => [o.date, o.name, "Amazon", usd(o.price)]);
  list.push(["", "Total", "", "=SUM(D2:D3)"]);
  const rows = ["Date", "Item", "Vendor", "Amount"];
  const borders = [162, 370, 795, 1060, 1311];
  const times = [15, 15.93, 16.86];
  pane(() => {
    rect(79, 48, 1282, 78, 0, "#234b3b");
    traffic();
    rect(209, 67, 35, 39, 5, "#ecf8e6");
    line(215, 80, 237, 80, green, 2);
    line(215, 89, 237, 89, green, 2);
    line(215, 97, 237, 97, green, 2);
    line(225, 74, 225, 100, green, 2);
    text("Studio expenses", 261, 97, 31, "white", 690);
    text("December", 1312, 96, 23, "#e2efe6", 530, "right");
    const totalReady = t >= 17.7;
    const row = t < 15.93 ? 0 : t < 16.86 ? 1 : 2;
    const column =
      row === 2
        ? 3
        : Math.min(3, Math.floor(clamp((t - times[row]) / 0.84) * 4));
    const formula = "=SUM(D2:D3)";
    rect(115, 142, 111, 46, 10, "#f3f5ef", "#d6ded6", 1);
    text("ABCD"[column] + (row + 2), 171, 173, 23, ink, 680, "center");
    text("fx", 267, 174, 31, green, "italic", "center");
    rect(305, 142, 1006, 46, 10, "white", edge, 1);
    if (row === 2)
      text(
        formula.slice(
          0,
          Math.floor(clamp((t - 16.86) / 0.78) * formula.length),
        ),
        327,
        174,
        25,
        green,
        640,
      );
    const top = 209,
      rh = 68;
    rect(115, top, 1196, 4 * rh, 8, "#fff", edge, 2);
    rect(115, top, 1196, rh, [8, 8, 0, 0], "#ebeee7");
    rect(115, top, 47, rh * 4, [8, 0, 0, 8], "#f3f5f0");
    for (const x of borders.slice(0, -1))
      line(x, top, x, top + 4 * rh, "#dedfda", 1.5);
    for (let j = 0; j < 4; j++) {
      const y = top + j * rh;
      if (j) line(115, y, 1311, y, "#dedfda", 1.5);
      text(String(j + 1), 138, y + 42, 21, muted, 550, "center");
      for (let i = 0; i < 4; i++) {
        const right = i === 3;
        const str = j ? list[j - 1][i] : rows[i];
        const amount =
          j === 0 || (j === 3 && totalReady)
            ? 1
            : clamp(
                (t -
                  times[j - 1] -
                  (j === 3 ? (i === 3 ? 0.08 : 0) : i * 0.21)) /
                  (j === 3 && i === 3 ? 0.72 : 0.18),
              );
        const shown =
          j === 3 && i === 3 && totalReady
            ? total
            : str.slice(0, Math.ceil(amount * str.length));
        if (j === 3 && i === 3 && totalReady)
          rect(1061, y + 1, 249, rh - 2, 0, "#d8f3da");
        text(
          shown,
          right ? 1288 : borders[i] + 20,
          y + 44,
          j ? 28 : 25,
          j === 3 || !j ? green : ink,
          j === 3 ? 780 : !j ? 690 : 530,
          right ? "right" : "left",
        );
      }
    }
    if (t > 12.2) {
      let x = borders[column],
        y = top + (row + 1) * rh,
        w = borders[column + 1] - x;
      rect(x, y, w, rh, 1, null, green, 3.5);
      rect(x + w - 6, y + rh - 6, 11, 11, 2, green);
    }
    text("December", 177, 517, 20, green, 690);
    line(164, 532, 296, 532, green, 5);
  });
  fade(phase(t, 11.8, 12.05) - phase(t, 12.4, 12.73), () =>
    cursor(
      t,
      [
        [11.8, 690, 430],
        [12.25, 242, 308],
      ],
      [12.26],
    ),
  );
  fade(phase(t, 17.4, 17.65) - phase(t, 18.55, 18.8), () =>
    cursor(t, [
      [17.4, 873, 324],
      [17.99, 1090, 440],
    ]),
  );
}
function draft(t) {
  const complete = t >= 24.85;
  const lines = [
    "Hi Finance,",
    "Could you reimburse " + total + " for the studio gear?",
    "Camera  " +
      usd(delivered[0].price) +
      "    +    Headphones  " +
      usd(delivered[1].price),
    "Both orders were delivered. Thanks!",
  ];
  pane(() => {
    rect(79, 48, 1282, 78, 0, ink);
    traffic();
    rect(206, 71, 41, 31, 5, null, cream, 3);
    path("M209 74L226 88L244 74", null, cream, 3);
    text("Mail", 264, 97, 31, "white", 700);
    text(
      complete ? "Draft saved" : "New message",
      1305,
      95,
      24,
      "#ffddba",
      580,
      "right",
    );
    rect(79, 126, 259, 409, 0, "#f7efe8");
    line(338, 126, 338, 535, edge, 2);
    ["Inbox", "Starred", "Sent", "Drafts"].forEach((label, i) => {
      const y = 188 + 61 * i;
      if (i === 3) rect(98, y - 39, 219, 57, 15, "#ffdbc6");
      group(133, y - 9, 1, () => {
        const d = [
          "M-15 2L-10 -10H10L15 2V11H-15ZM-15 2H-5L-3 5H3L5 2H15",
          "M0 -15L4 -5L15 -4L7 3L9 14L0 8L-9 14L-7 3L-15 -4L-4 -5Z",
          "M-13 -12L15 0L-13 12L-9 0ZM-9 0H3",
          "M-10 -13H4L11 -6V13H-10ZM4 -13V-6H11M-5 0H5M-5 6H2",
        ][i];
        path(d, null, i === 3 ? red : muted, 2.4);
      });
      text(label, 164, y, 25, i === 3 ? red : muted, i === 3 ? 720 : 530);
      if (i === 3) text("1", 293, y, 23, red, 700, "right");
    });
    line(379, 193, 1316, 193, edge, 2);
    line(379, 255, 1316, 255, edge, 2);
    text("To", 381, 172, 23, muted, 520);
    rect(496, 140, 132, 44, 21, "#f4e9e2");
    circle(521, 162, 16, "#814251");
    text("F", 521, 169, 17, cream, 700, "center");
    text("Finance", 547, 170, 20, ink, 610);
    text("Subject", 381, 234, 23, muted, 520);
    text("Studio gear reimbursement", 503, 234, 28, ink, 690);
    let length = Math.round(clamp((t - 21.87) / 2.93) * lines.join("").length);
    lines.forEach((s, i) => {
      const visible = s.slice(0, Math.max(0, length));
      const y = 302 + 42 * i;
      text(visible, 380, y, 28, ink, 510);
      if (
        length >= 0 &&
        length < s.length &&
        !complete &&
        t >= 19.62 &&
        (length || Math.floor(t * 2) % 2)
      ) {
        const x = 383 + c.measureText(visible).width;
        line(x, y - 24, x, y + 4, ink, 2.5);
      }
      length -= s.length;
    });
    rect(378, 463, 140, 51, 24, ink);
    text("Send", 430, 497, 23, "white", 600, "center");
    path("M469 479L491 488L469 498L472 488ZM472 488H481", null, cream, 2.3);
    if (complete) {
      checkmark(1083, 488, 14);
      text("Saved to Drafts", 1111, 497, 24, green, 690);
    }
  });
}
function approve(t, start, mail) {
  const p = t - start,
    alpha = phase(p, 0, 0.24) - phase(p, 1.9, 2.11);
  if (!alpha) return;
  rect(0, 0, 1440, 810, 0, "#1b0e233f");
  const card = byId("approvalCard"),
    hand = byId("hand");
  card.hidden = false;
  card.style.opacity = alpha;
  card.style.transform =
    "translate(-50%,-50%) scale(" + (1.65 + 0.08 * alpha) + ")";
  const doc = card.contentDocument;
  doc.getElementById("details").textContent = mail
    ? "Hi Finance,\nCould you reimburse " + total + " for the studio gear?"
    : "Dec 12     Studio camera      Amazon     $259.00\nDec 15     Headphones          Amazon       $89.00";
  doc.getElementById("allow").style.filter =
    p > 1.63 ? "brightness(125%)" : "none";
  hand.removeAttribute("hidden");
  hand.style.display = p < 0.75 ? "none" : "block";
  hand.style.left = 660 + 325 * phase(p, 0.75, 1.59) + "px";
  hand.style.top = 489 - 53 * phase(p, 0.75, 1.59) + "px";
  hand.style.transform =
    "scale(" + (1 - 0.2 * Math.sin(Math.PI * clamp((p - 1.6) / 0.22))) + ")";
}
function desk(t) {
  const cues = [
    [0, "Check my Amazon orders."],
    [2.26, "Add the delivered studio gear to my expense sheet,"],
    [5.66, "then draft a reimbursement email."],
    [7.89, "Don’t send it."],
    [9.44, "2 delivered orders. I skipped the cancelled book."],
    [11.42, "Adding the camera and headphones to Expenses…"],
    [12.73, "Waiting for approval to fill the sheet…"],
    [14.68, "Entering two expenses…"],
    [16.82, "Calculating the total…"],
    [17.82, "Two orders total " + total + "."],
    [19.08, "Preparing a draft for Finance…"],
    [19.71, "Waiting for approval to write the draft…"],
    [21.72, "Typing the reimbursement request…"],
    [24.9, total + " logged. Email drafted and left unsent."],
  ];
  const [start, msg] = cues.filter(([at]) => at <= t).at(-1);
  const on = t < 9.44;
  const partial = on
    ? msg.slice(
        0,
        Math.ceil(
          msg.length *
            clamp(
              (t - start + 0.12) /
                [1.66, 2.98, 1.92, 1.08][cues.findIndex((q) => q[0] === start)],
            ),
        ),
      )
    : msg;
  bar(t, "Ask OpenDive…", partial, on, "orders");
}
function order(t) {
  const a = phase(t, 11.31, 12.12),
    b = phase(t, 18.79, 19.59);
  // Animate the sheet and mail windows over the outgoing view, then settle.
  function layer(fn, p, incoming) {
    const f = incoming ? 1 - p : p;
    fade(incoming ? clamp((1 - f) * 2.1) : 1 - f, () =>
      group(
        720 + (incoming ? 310 : -228) * f,
        292 + f * (incoming ? 44 : -14),
        1 - 0.13 * f,
        () => {
          c.translate(-720, -292);
          fn(t);
        },
        f * (incoming ? 0.064 : -0.05),
      ),
    );
  }
  c.save();
  const zoom =
    0.044 * (phase(t, 1.3, 3.8) - phase(t, 8, 10)) +
    0.052 * (phase(t, 15.2, 17.74) - phase(t, 18.05, 18.8)) +
    0.05 * phase(t, 22, 25.9);
  c.translate(720, 293);
  c.scale(1 + zoom, 1 + zoom);
  c.translate(-720, -293);
  if (a < 1) layer(store, a, false);
  if (a > 0 && b < 1) layer(sheet, b || a, !b);
  if (b > 0) layer(draft, b, true);
  c.restore();
  byId("approvalCard").hidden = true;
  byId("hand").style.display = "none";
  approve(t, 12.73, false);
  approve(t, 19.71, true);
  desk(t);
}
function music(t, keys) {
  let playing = false,
    track = 0,
    start = 0,
    last = 0;
  for (const [at, key] of keys)
    if (t >= at) {
      if (key === "space") {
        playing = !playing;
        if (playing) start = at;
        else last = at - start;
      }
      if (key === "right") {
        track++;
        start = at;
      }
    }
  let elapsed = playing ? t - start : last;
  let warm = track > 0;
  let light = warm ? "#ffbb77" : "#ffa29c";
  const title = warm ? "Dune Radio" : "Afterglow";
  const color = warm ? "#e55122" : "#ab3454";
  const rotate = elapsed * 1.6;
  shadow(() => rect(94, 57, 1252, 500, 30, ink));
  c.save();
  rect(94, 57, 1252, 500, 30, ink);
  c.clip();
  const haze = c.createRadialGradient(330, 310, 0, 350, 240, 760);
  haze.addColorStop(0, warm ? "#ae4a25" : "#813246");
  haze.addColorStop(1, "#221722");
  rect(90, 54, 1260, 510, 0, haze);
  group(
    407,
    304,
    1,
    () => {
      circle(0, 0, 209, "#120e17", "#794f55", 2);
      for (let i = 72; i < 207; i += 3)
        circle(0, 0, i, null, i % 5 ? "#372936" : "#5e3d45", 0.8);
      for (let a of [0.4, 3.54]) {
        for (let i = -16; i <= 16; i++) {
          c.lineCap = "butt";
          c.beginPath();
          c.arc(0, 0, 140, a + i * 0.018, a + i * 0.018 + 0.0185);
          paint(
            null,
            "rgba(255,225,222," + 0.2 * (1 - Math.abs(i) / 16) + ")",
            133,
          );
        }
      }
      circle(0, 0, 70, color);
      circle(0, 0, 61, null, light, 2);
      text("Side " + (warm ? "B" : "A"), 0, -24, 24, cream, "italic", "center");
      circle(0, 0, 7, ink);
      circle(0, 37, 8, light);
    },
    rotate,
  );
  group(
    335,
    307,
    1,
    () => {
      shadow(() => rect(-189, -189, 378, 378, 9, color));
      c.save();
      rect(
        -189,
        -189,
        378,
        378,
        9,
        grad(0, -190, 0, 190, warm ? "#ffcd79" : "#f5a1a0", color),
      );
      c.clip();
      circle(60, -5, 104, warm ? "#ffedab" : "#ffd8bb");
      for (let i = 0; i < 6; i++) {
        c.beginPath();
        c.moveTo(-202, 10 + i * 27);
        for (let x = -201; x <= 202; x++)
          c.lineTo(
            x,
            10 +
              26 * i +
              39 * Math.cos(x * 0.013 + i * 0.76 + (warm ? 3 : 0)) +
              11 * Math.sin(x * 0.019 + i * 0.39),
          );
        c.lineTo(201, 211);
        c.lineTo(-205, 211);
        c.closePath();
        paint(
          [color, "#ac3344", "#802441", "#62203b", "#461e37", "#241725"][i],
        );
      }
      text(title, -158, -104, 71, ink, "italic");
      text("OPENDIVE   /   0" + (track + 1), -154, 154, 16, cream, 720);
      c.restore();
    },
    -0.048 + 0.03 * phase(t, 7.36, 8.2),
  );
  const mid = 946;
  text(
    "EVENING MIX     /     0" + (track + 1) + "   OF   02",
    mid,
    151,
    21,
    light,
    700,
    "center",
  );
  text(title, mid, 244, 77, cream, 680, "center");
  text("OpenDive Sessions", mid, 288, 25, "#ecc8c3", 510, "center");
  for (let j = 0; j < 68; j++) {
    let v =
      0.45 +
      0.16 * Math.sin(0.3 * j) +
      0.18 * Math.cos(j * 0.8) +
      0.17 * Math.sin(j * 2.7);
    const h =
      4 + v * (playing ? 22 + 17 * Math.sin(j * 0.13 + t * 6) ** 2 : 19);
    let x = 694 + j * 7.55;
    line(x, 355 - h, x, 355 + h, j < elapsed * 6 ? light : "#805361", 4.4);
  }
  text("0:0" + Math.floor(elapsed), 696, 417, 20, light, 550);
  text(
    playing ? "Playing" : elapsed ? "Paused" : "Ready",
    1202,
    417,
    20,
    light,
    580,
    "right",
  );
  group(mid, 466, 1, () => {
    circle(0, 0, 43, light);
    if (playing) {
      rect(-13, -16, 9, 32, 3, ink);
      rect(4, -16, 9, 32, 3, ink);
    } else path("M-9 -18L18 0L-9 18Z", ink);
    for (let d of [-1, 1])
      group(
        d * 104,
        0,
        1,
        () => {
          path("M-12 -14L10 0L-12 14Z", cream);
          rect(9, -14, 5, 28, 2, cream);
        },
        d < 0 ? Math.PI : 0,
      );
  });
  c.restore();
  const cmd =
    t < 5.55 ? "Press space." : t < 10.9 ? "Press right." : "Press space.";
  let listening = t < 2.1 || (t >= 5.55 && t < 7.5) || (t >= 10.9 && t < 12.9);
  bar(
    t,
    cmd,
    listening
      ? ""
      : t < 5.55
        ? "Pressed Space"
        : t < 10.9
          ? "Pressed Right Arrow"
          : "Pressed Space",
    listening,
    "mix",
  );
}
window.frame = (film, t, keys) => {
  c.lineCap = "round";
  c.lineJoin = "round";
  c.drawImage(sky, 0, 0, 1440, 810);
  if (film === "orders") order(t);
  else music(t, keys);
  const bounds = byId("desktopBar").getBoundingClientRect();
  if (
    bounds.bottom > 801 ||
    bounds.top < 541 ||
    byId("answer").scrollHeight > byId("answer").clientHeight + 1
  )
    throw Error(
      "Toolbar overflow at " + t + ": " + bounds.top + " to " + bounds.bottom,
    );
  return new Promise((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))),
  );
};
