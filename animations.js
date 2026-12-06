const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

if ("IntersectionObserver" in window && "animate" in Element.prototype) {
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);

      if (motion.matches || target.matches(":target, :focus-within") || target.querySelector(":target")) continue;

      target.animate(
        [{ opacity: 0.72, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }],
        { duration: 360, easing: "ease-out" },
      );
    }
  });

  const sections = document.querySelectorAll("[data-reveal]");
  for (const section of sections) observer.observe(section);

  motion.addEventListener("change", () => {
    if (!motion.matches) return;
    for (const section of sections) {
      for (const animation of section.getAnimations()) animation.cancel();
    }
  });
}
