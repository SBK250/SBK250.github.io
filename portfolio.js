/* Progressive enhancement: content, navigation and case studies work without JS. */
(() => {
 const links = Array.from(document.querySelectorAll('nav a[href^="#"]'));
 if (!('IntersectionObserver' in window)) return;
 const sections = links.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
 const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
   if (!entry.isIntersecting) continue;
   for (const link of links) {
    if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
   }
  }
 }, { rootMargin: '-20% 0px -55% 0px' });
 sections.forEach(section => observer.observe(section));
})();
