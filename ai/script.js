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

// Floating Hamburger + Side Drawer
const ham = document.getElementById('dsHamburger');
const drawer = document.getElementById('dsDrawer');
if (ham && drawer) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 180 || drawer.classList.contains('open')) ham.classList.add('visible');
    else ham.classList.remove('visible');
  }, { passive: true });
  ham.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    ham.classList.toggle('open', open);
    ham.innerHTML = open ? '&times;' : '&#9776;';
  });
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    drawer.classList.remove('open'); ham.classList.remove('open'); ham.innerHTML = '&#9776;';
  }));
}
// Cursor-following hover preview on project rows
const preview = document.getElementById('dsHoverPreview');
const previewTitle = document.getElementById('dsPreviewTitle');
if (preview && previewTitle) {
  document.querySelectorAll('.ds-project-row').forEach(row => {
    row.addEventListener('mouseenter', () => {
      previewTitle.textContent = row.querySelector('.ds-proj-title')?.textContent || '';
      preview.classList.add('active');
    });
    row.addEventListener('mouseleave', () => preview.classList.remove('active'));
    row.addEventListener('mousemove', (e) => {
      preview.style.left = e.clientX + 'px';
      preview.style.top = e.clientY + 'px';
    });
  });
}

// Page transition curtain on nav/drawer anchor clicks
(function () {
  const curtain = document.getElementById('dsCurtain');
  const curtainText = document.getElementById('dsCurtainText');
  if (!curtain || !curtainText) return;
  document.querySelectorAll('.ds-links a, .ds-drawer-nav a').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith("http") || href.startsWith("mailto:")) return;
      e.preventDefault();
      curtainText.innerHTML = '&bull; ' + link.textContent.trim();
      curtain.classList.remove('exit');
      curtain.classList.add('active');
      setTimeout(() => {
        window.location.href = href;
        curtain.classList.remove('active');
        curtain.classList.add('exit');
        setTimeout(() => curtain.classList.remove('exit'), 550);
      }, 450);
    });
  });
})();

// Reverse marquee direction on scroll
let lastScrollY = window.scrollY;
window.addEventListener('scroll', () => {
  if (!window.gsap || !marquee) return;
  const dir = window.scrollY >= lastScrollY ? 1 : -1;
  gsap.getTweensOf(marquee).forEach(t => gsap.to(t, { timeScale: dir, duration: 0.3 }));
  lastScrollY = window.scrollY;
}, { passive: true });
// Work page filter pills
document.querySelectorAll('.ds-filter-pills [data-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ds-filter-pills [data-filter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.ds-project-row').forEach(r => {
      r.style.display = (f === 'all' || r.dataset.cat === f) ? 'grid' : 'none';
    });
  });
});

// Inner span magnetic pull + dynamic curved footer flatten on scroll
document.querySelectorAll('.ds-magnetic-btn, .ds-pill').forEach((btn) => {
  const span = btn.querySelector('span');
  btn.addEventListener('mousemove', (e) => {
    const r = btn.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.28;
    const y = (e.clientY - r.top - r.height / 2) * 0.28;
    if (window.gsap) {
      gsap.to(btn, { x, y, duration: 0.35, ease: 'power3.out' });
      if (span) gsap.to(span, { x: x * 0.5, y: y * 0.5, duration: 0.35, ease: 'power3.out' });
    }
  });
  btn.addEventListener('mouseleave', () => {
    if (window.gsap) {
      gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      if (span) gsap.to(span, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    }
  });
});

const workWrap = document.querySelector('.ds-work-wrap');
if (workWrap) {
  window.addEventListener('scroll', () => {
    const rect = workWrap.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.bottom) / 300));
    const curve = Math.round(64 * (1 - progress));
    workWrap.style.borderBottomLeftRadius = '50% ' + curve + 'px';
    workWrap.style.borderBottomRightRadius = '50% ' + curve + 'px';
  }, { passive: true });
}
