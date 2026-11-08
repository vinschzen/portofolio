/* js/lib/images.js: image slots, logo spots, photo collages. */
/* Image slots. Files live in /img and are referenced by name only.
   The extension is flexible: "work1_1.png" is also found as .jpg .jpeg .webp or .avif.
   Missing files show a dashed ASCII placeholder with the expected filename. */
function tryImg(name, done) {
  const base = name.replace(/\.(png|jpe?g|webp|avif|gif)$/i, ""),
    ext = [...new Set([name.slice(base.length), ".png", ".jpg", ".jpeg", ".webp", ".avif"].filter(Boolean))],
    im = new Image();
  let i = 0;
  im.onload = () => done(im);
  im.onerror = () => {
    if (++i < ext.length) im.src = IMG_DIR + base + ext[i];
  };
  im.src = IMG_DIR + base + ext[0];
}
const slot = ([s, c]) =>
  `<figure class="slot" data-img="${s}"><div class="ph">┌─────────────┐\n│  drop image │\n└─────────────┘\nimg/${s}</div><figcaption>${c}</figcaption></figure>`;
function hyd(root) {
  $$(".slot:not(.has)", root).forEach((f) =>
    tryImg(f.dataset.img, (im) => {
      im.alt = $("figcaption", f).textContent;
      f.classList.add("has");
      if (f.dataset.nat) f.classList.add("nat");
      const ph = $(".ph", f);
      if (ph) ph.remove();
      f.prepend(im);
    }),
  );
  $$(".lgo:not(.has)", root).forEach((f) =>
    tryImg(f.dataset.img, (im) => {
      im.alt = f.dataset.t;
      f.classList.add("has");
      f.append(im);
    }),
  );
}

function collage(l, lab, cap) {
  return `<figure class="fig"><div class="collage">${l.map(slot).join("")}</div><figcaption><b>${lab}.</b> ${cap}</figcaption></figure>`;
}
