/* js/main.js: builds the Home / Work / CV views from js/data/site.js and handles hash routing. */
/* build */
const worksList = WORKS.map(
  (w) =>
    `<a class="w" href="works/${w.file}"><span class="n">${w.n}.</span><h3>${w.title}</h3><span class="y">${w.y}</span><p>${w.short}</p></a>`,
).join("");
$("#wl").innerHTML = worksList;
$("#wl2").innerHTML = worksList;
ME.job.logos = [
  ["logo-kemenkeu.png", "Kemenkeu"],
  ["logo-bptapera.png", "BP Tapera"],
];
ME.apple.logos = [["logo-apple.png", "Apple"]];
const jobH = (j) =>
  `<div class="job"><div><h3>${j.t}</h3><div style="display:flex;gap:12px;margin:14px 0 4px">${j.logos.map((l) => `<span class="lgo big" data-img="${l[0]}" data-t="${l[1]}"></span>`).join("")}</div><p class="m">${j.o}<br>${j.m}</p></div><div>${j.subs.map((x) => `<div class="sub"><h4>${x[0]}</h4><p>${x[1]}</p></div>`).join("")}</div></div>`;
$("#exp").innerHTML =
  jobH(ME.job) +
  `<figure class="fig"><div class="fb">${etl()}</div><figcaption><b>Figure 2.</b> Data flow at BP Tapera, from source systems to dashboards and forecasts. Hollow squares are raw records; filled squares are analysis-ready data.</figcaption></figure>` +
  collage(
    [
      ["bptapera-1.jpg", "At the office"],
      ["bptapera-2.jpg", "With the team"],
      ["bptapera-3.jpg", "At my desk"],
    ],
    "Figure 3",
    "The BP Tapera office and the data team.",
  ) +
  `<div class="jb">` +
  jobH(ME.apple) +
  `<figure class="fig"><div class="fb">${arLoop()}</div><figcaption><b>Figure 4.</b> The AR loop: each camera frame is processed, pose and surfaces are estimated, and 3D telemetry anchors content before the next frame. Illustrative diagram.</figcaption></figure>` +
  collage(
    [
      ["apple-1.jpg", "At Apple"],
      ["apple-2.jpg", "With the team"],
      ["apple-3.jpg", "Building the app"],
    ],
    "Figure 5",
    "Time at Apple.",
  ) +
  `</div>`;
$("#st").innerHTML = ME.stack.map((s) => `<dt>${s[0]}</dt><dd>${s[1]}</dd>`).join("");
$("#ct").innerHTML = ME.contact.map((c) => `<dt>${c[0]}</dt><dd><a href="${c[2]}">${c[1]}</a></dd>`).join("");
$('[data-s="home"]').innerHTML = ME.slots.map(slot).join("");
hyd(document);
$("#prev").onclick = (e) => {
  const o = e.target.getAttribute("aria-expanded") === "true";
  e.target.setAttribute("aria-expanded", !o);
  e.target.textContent = o ? "Preview here" : "Hide preview";
  $("#pv").innerHTML = o ? "" : '<iframe src="assets/Vinshent_CV.pdf" title="CV preview"></iframe>';
};

/* ---------- routing (home / work / cv) ---------- */
function route() {
  const h = location.hash.slice(1) || "home",
    id = ["home", "work", "cv"].includes(h) ? h : "home";
  $$("main").forEach((m) => m.classList.toggle("on", m.id === "v-" + id));
  $$("nav a").forEach((a) => a.classList.toggle("on", a.dataset.v === id));
  scrollTo(0, 0);
  reveal($("#v-" + id));
}
addEventListener("hashchange", () => {
  const m = $("main.on");
  if (reduce || !m) {
    route();
    return;
  }
  smearOut(m);
  setTimeout(() => {
    m.classList.remove("sm-out");
    route();
    smearIn($("main.on"));
  }, 200);
});
route();
if (!reduce) smearIn($("main.on"));
