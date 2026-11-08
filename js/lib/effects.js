/* js/lib/effects.js: staggered text glitch + RGB smear page transitions + nav scramble. */
/* page transition: staticy step-in + scramble decode */
function scr(el, delay) {
  const ns = [],
    w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) if (n.nodeValue.trim()) ns.push([n, n.nodeValue]);
  const g = "01#%&*+<>/▒░",
    tot = ns.reduce((a, x) => a + x[1].length, 0);
  setTimeout(() => {
    const st = performance.now(),
      D = 300 + Math.random() * 300;
    let lt = 0;
    (function f(now) {
      if (now - lt < 40 && now - st < D) {
        requestAnimationFrame(f);
        return;
      }
      lt = now;
      const k = Math.floor(Math.min(1, (now - st) / D) * tot);
      let c = 0;
      ns.forEach(([nd, o]) => {
        nd.nodeValue = [...o]
          .map((ch, i) => (c + i < k || ch == " " ? ch : g[(Math.random() * g.length) | 0]))
          .join("");
        c += o.length;
      });
      if (k < tot) requestAnimationFrame(f);
      else ns.forEach(([nd, o]) => (nd.nodeValue = o));
    })(st);
  }, delay);
}
function reveal(root) {
  if (reduce) return;
  let els = $$("h1,h2,h3,h4,p,li,dt,dd,blockquote,.by,.abs,figure,a.w,.btn,.back,.next", root).filter(
    (e) => !e.closest("#role"),
  );
  els = els.filter((e) => !els.some((o) => o !== e && e.contains(o)));
  els.forEach((e, i) => {
    const d = Math.min(i * 55, 1000) + Math.random() * 140,
      Q = (a, b) => a + Math.random() * (b - a),
      V = (k, v) => e.style.setProperty(k, v);
    V("--d", d + "ms");
    V("--jx", Q(-9, 9) + "px");
    V("--jy", Q(3, 16) + "px");
    V("--rx", Q(2, 10) + "px");
    V("--du", Q(0.35, 0.75) + "s");
    V("--st", Math.round(Q(3, 7)));
    e.classList.add("rv");
    e.addEventListener(
      "animationend",
      (ev) => {
        if (ev.target === e) e.classList.remove("rv");
      },
      { once: true },
    );
    const t = e.matches("a.w") ? e.querySelector("h3") : e;
    if (t.textContent.length < 130 && !t.closest("figure")) scr(t, d);
  });
}
/* RGB smear between pages (hash routes and real page loads) */
const rnd = (a, b) => a + Math.random() * (b - a);
function smearOut(m) {
  m.style.setProperty("--sx", rnd(8, 26) + "px");
  m.style.setProperty("--sd", Math.random() < 0.5 ? -1 : 1);
  m.classList.add("sm-out");
}
function smearIn(n) {
  n.style.setProperty("--sx", rnd(8, 26) + "px");
  n.style.setProperty("--sd", Math.random() < 0.5 ? -1 : 1);
  n.classList.add("sm-in");
  setTimeout(() => n.classList.remove("sm-in"), 500);
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href]");
  if (
    !a ||
    reduce ||
    e.defaultPrevented ||
    e.metaKey ||
    e.ctrlKey ||
    e.shiftKey ||
    a.target ||
    a.hasAttribute("download")
  )
    return;
  const u = new URL(a.href, location.href);
  if (u.protocol !== location.protocol || u.origin !== location.origin || u.pathname === location.pathname)
    return;
  e.preventDefault();
  smearOut($("main.on"));
  setTimeout(() => {
    location.href = a.href;
  }, 200);
});
addEventListener("pageshow", (e) => {
  if (e.persisted) $$("main").forEach((m) => m.classList.remove("sm-out"));
});
/* nav scramble on hover */
$$("nav a").forEach((a) => {
  const o = a.textContent;
  a.addEventListener("mouseenter", () => {
    if (reduce) return;
    let n = 0;
    const g = "01#%&*+<>/",
      t = setInterval(() => {
        a.textContent = [...o].map((c, k) => (k < n ? c : g[(Math.random() * g.length) | 0])).join("");
        if (++n > o.length) {
          clearInterval(t);
          a.textContent = o;
        }
      }, 45);
  });
});
