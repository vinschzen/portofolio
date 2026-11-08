/* js/lib/util.js: tiny DOM helpers. */
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)],
  reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
