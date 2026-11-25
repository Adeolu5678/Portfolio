// Lenis smooth scroll
if (window.Lenis) {
  const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
}

// Infinite marquee animation
const marquee = document.getElementById("dsMarquee");
if (marquee && window.gsap) {
  gsap.to(marquee, {
    xPercent: -50,
    repeat: -1,
    duration: 18,
    ease: "none"
  });
}

// Subtle magnetic effect on circular buttons
document.querySelectorAll(".ds-magnetic-btn").forEach((btn) => {
  btn.addEventListener("mousemove", (e) => {
    const r = btn.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.25;
    const y = (e.clientY - r.top - r.height / 2) * 0.25;
    btn.style.transform = `translate(${x}px, ${y}px)`;
  });
  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translate(0, 0)";
  });
});
