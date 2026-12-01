// Rolls a number up from 0 when it scrolls into view, keeping thousands separators:
//   <span data-count-to="12000">12,000</span>
// The server-rendered text is the final value, so it reads correctly without JS or motion.
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const format = new Intl.NumberFormat('en-GB');

if (!reduced && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      const el = entry.target;
      const target = Number(el.dataset.countTo);
      const start = performance.now();
      const duration = Math.min(2200, 900 + String(target).length * 220);
      const frame = (now) => {
        const p = Math.min(1, (now - start) / duration);
        el.textContent = format.format(Math.round(target * (1 - Math.pow(1 - p, 4))));
        if (p < 1) requestAnimationFrame(frame);
      };
      el.textContent = '0';
      requestAnimationFrame(frame);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('[data-count-to]').forEach((el) => observer.observe(el));
}
