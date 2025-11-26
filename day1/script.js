const tl = gsap.timeline({
  defaults: { duration: 1, ease: "power3.out" },
});

// Whole section entry animation
tl.from("#about", {
  opacity: 0,
  y: 60,
});

// Text details animation (h2, h5, p, button)
tl.from(
  "#about .details > *",
  {
    opacity: 0,
    y: 30,
    stagger: 0.2,
  },
  "-=0.5"
);

// Image animation
gsap.from(".img", {
  opacity: 0,
  duration: 2,
  ease: "power1.in",
});
