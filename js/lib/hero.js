/* js/lib/hero.js: typed role line, ASCII EEG hero, footer clock. */
/* typed role */
(function () {
  const el = $("#role");
  let i = 0,
    j = 0,
    d = 0;
  if (reduce) {
    el.textContent = ME.roles[0];
    return;
  }
  (function t() {
    const s = ME.roles[i];
    el.textContent = s.slice(0, j) + "▍";
    if (!d && j < s.length) {
      j++;
      setTimeout(t, 60);
    } else if (!d) {
      d = 1;
      setTimeout(t, 1700);
    } else if (j > 0) {
      j--;
      setTimeout(t, 24);
    } else {
      d = 0;
      i = (i + 1) % ME.roles.length;
      setTimeout(t, 300);
    }
  })();
})();
/* hero: ASCII EEG */
(function () {
  const pre = $("#eeg"),
    W_ = 78,
    H = 5,
    ch = ["C3", "Cz", "C4", "Pz"],
    cls = ["MI-1", "MI-2", "MI-3", "MI-4", "MI-5"];
  let t = 0,
    cur = 0,
    conf = 0.5;
  const sig = (c, x, t) => {
    const p = x * 0.35 + t;
    return (
      Math.sin(p * (1 + c * 0.17)) * 0.45 +
      Math.sin(p * 2.7 + c) * 0.25 +
      Math.sin(p * 0.4) * 0.2 +
      Math.sin(p * 13.1 + c * 7) * 0.12 +
      (Math.sin(p * 0.9) > 0.8 ? Math.sin(p * 9) * 0.35 : 0)
    );
  };
  function frame() {
    let o = "";
    ch.forEach((n, c) => {
      const g = Array.from({ length: H }, () => Array(W_).fill(" "));
      let pv = null;
      for (let x = 0; x < W_; x++) {
        const v = sig(c, x, t),
          r = Math.max(0, Math.min(H - 1, Math.round((1 - (v + 0.9) / 1.8) * (H - 1))));
        g[r][x] = "●";
        if (pv !== null && Math.abs(pv - r) > 1)
          for (let k = Math.min(pv, r) + 1; k < Math.max(pv, r); k++) g[k][x] = "│";
        pv = r;
      }
      o += `<span class="lb">${n} ┤</span>${g.map((r, i) => (i ? '<span class="lb">   │</span>' : "") + r.join("")).join("\n")}\n`;
    });
    o += `<span class="lb">    └${"─".repeat(W_)}  t=${t.toFixed(1).padStart(7)}s</span>\n<span class="lb">    256Hz  decode →</span> <span class="hi">${cls[cur]}</span> ${"█".repeat(Math.round(conf * 20)).padEnd(20, "░")} <span class="hi">${(conf * 100).toFixed(0)}%</span>`;
    pre.innerHTML = o;
  }
  frame();
  if (reduce) return;
  let last = 0;
  (function loop(ts) {
    if ($("#v-home").classList.contains("on") && ts - last > 55) {
      t += 0.09;
      last = ts;
      if (Math.floor(t * 10) % 40 === 0) {
        cur = (Math.random() * cls.length) | 0;
        conf = 0.55 + Math.random() * 0.4;
      }
      frame();
    }
    requestAnimationFrame(loop);
  })(0);
})();
(function () {
  const c = $("#clock"),
    f = () =>
      (c.textContent = "Jakarta · " + new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Jakarta" }));
  f();
  setInterval(f, 1000);
})();
