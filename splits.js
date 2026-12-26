// The Doubles clips: each plays while it's on screen, and a tap pauses it. With reduced motion on, it waits for the tap.
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const play = v => { v.play().catch(() => {}); };
  const seen = new IntersectionObserver(all => {
    for (const { target: v, isIntersecting } of all) {
      if (!isIntersecting) v.pause();
      else if (!v.held) play(v);
    }
  }, { threshold: 0.35 });
  for (const b of document.querySelectorAll(".split")) {
    const v = b.querySelector("video");
    v.held = calm;
    b.addEventListener("click", () => {
      v.held = !v.paused;
      if (v.held) v.pause(); else play(v);
    });
    seen.observe(v);
  }
})();
