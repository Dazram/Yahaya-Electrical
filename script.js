/* ==========================================================================
   YAHAYA ELECTRICAL — site interactivity
   ========================================================================== */

/* ---------------------------------------------------------------------- */
/* Gallery data                                                            */
/* Edit this array to add, remove, or re-tag project photos.               */
/* category: 'solar' | 'industrial' | 'residential' | 'security'          */
/* badge: short spec-style label shown on hover (e.g. "3-Phase Power")     */
/* ---------------------------------------------------------------------- */
const galleryItems = [
  { src: 'Images/gallery-01.jpg', category: 'solar',       title: 'Off-Grid Battery Bank',        badge: 'Hybrid Inverter' },
  { src: 'Images/gallery-02.jpg', category: 'solar',       title: 'Hybrid Inverter Setup',         badge: 'MPPT Inverter' },
  { src: 'Images/gallery-03.jpg', category: 'solar',       title: 'Battery & Inverter Install',     badge: 'Lithium Battery' },
  { src: 'Images/gallery-04.jpg', category: 'residential', title: 'Interior Lighting Fit-Out',      badge: 'LED Retrofit' },
  { src: 'Images/gallery-05.jpg', category: 'residential', title: 'Chandelier Installation',        badge: 'Interior Lighting' },
  { src: 'Images/gallery-06.jpg', category: 'residential', title: 'LED Cove Lighting',              badge: 'Mood Lighting' },
  { src: 'Images/gallery-07.jpg', category: 'residential', title: 'Outdoor Wall Lighting',          badge: 'Exterior Lighting' },
  { src: 'Images/gallery-08.jpg', category: 'industrial',  title: 'Switchgear Cabinet',             badge: '3-Phase Power' },
  { src: 'Images/gallery-09.jpg', category: 'solar',       title: 'Rooftop Panel Array',            badge: 'Solar PV Array' },
  { src: 'Images/gallery-10.jpg', category: 'residential', title: 'Pendant Light Fit',              badge: 'Interior Lighting' },
  { src: 'Images/gallery-11.jpg', category: 'residential', title: 'Cage Light Fixture',             badge: 'LED Retrofit' },
  { src: 'Images/gallery-12.jpg', category: 'residential', title: 'New Build Wiring',               badge: 'New Build' },
  { src: 'Images/gallery-13.jpg', category: 'residential', title: 'Designer LED Ceiling',           badge: 'Smart Lighting' },
  { src: 'Images/gallery-14.jpg', category: 'industrial',  title: 'Cable Tray & Switchgear',        badge: 'Cable Containment' },
  { src: 'Images/gallery-15.jpg', category: 'residential', title: 'DB Board Upgrade',               badge: 'DB Panel' },
  { src: 'Images/gallery-16.jpg', category: 'residential', title: 'Recessed Cove Lighting',         badge: 'Mood Lighting' },
  { src: 'Images/gallery-17.jpg', category: 'industrial',  title: 'Industrial Control Panel',       badge: 'Industrial DB' },
  { src: 'Images/gallery-18.jpg', category: 'residential', title: 'Ceiling Fixture Rough-In',       badge: 'New Build' },
  { src: 'Images/gallery-19.jpg', category: 'security',    title: 'CCTV Monitor Setup',             badge: '4K IP Camera' },
  { src: 'Images/gallery-20.jpeg', category: 'security',   title: 'NVR & CCTV Install',             badge: 'NVR Remote Viewing' },
  { src: 'Images/gallery-21.jpeg', category: 'industrial', title: 'Industrial Contactors',          badge: 'Heavy Machinery' },
  { src: 'Images/gallery-22.jpeg', category: 'security',   title: 'Multi-Camera CCTV Wall',         badge: '4K IP Camera' },
  { src: 'Images/gallery-23.jpeg', category: 'solar',      title: 'Battery Bank Commissioning',     badge: 'Battery Bank' },
  { src: 'Images/gallery-24.jpeg', category: 'solar',      title: 'Inverter Close Wiring',          badge: 'MPPT Inverter' },
  { src: 'Images/gallery-25.jpeg', category: 'security',   title: 'CCTV Control Station',           badge: 'NVR Remote Viewing' },
  { src: 'Images/gallery-26.jpeg', category: 'solar',      title: 'Lithium Battery Stack',          badge: 'Lithium Battery' },
  { src: 'Images/gallery-27.jpeg', category: 'solar',      title: 'Kitchen Inverter Install',       badge: 'Hybrid Inverter' },
  { src: 'Images/gallery-28.jpeg', category: 'solar',      title: 'Solar Inverter Commissioning',   badge: 'Hybrid Inverter' },
  { src: 'Images/gallery-29.jpeg', category: 'solar',      title: 'Battery Bank Array',             badge: 'Battery Bank' },
  { src: 'Images/gallery-30.jpeg', category: 'residential', title: 'Suburban Rewire Project',       badge: 'Full Rewire' },
  { src: 'Images/gallery-31.jpeg', category: 'industrial', title: '3-Phase DB Board',               badge: '3-Phase Power' },
  { src: 'Images/gallery-32.jpeg', category: 'residential', title: 'Home Electrical Upgrade',       badge: 'DB Panel' },
  { src: 'Images/gallery-33.jpeg', category: 'industrial', title: 'Industrial DB Panel',            badge: 'Industrial DB' },
  { src: 'Images/gallery-34.jpeg', category: 'security',   title: 'Perimeter Security Lighting',    badge: 'Security Floodlight' },
  { src: 'Images/gallery-35.jpeg', category: 'security',   title: 'Gate Floodlight Install',        badge: 'Security Floodlight' },
];

const categoryLabels = {
  solar: 'Solar',
  industrial: 'Industrial',
  residential: 'Residential',
  security: 'Security',
};

function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;
  grid.innerHTML = galleryItems.map((item, i) => `
    <div class="gallery-item reveal in" data-category="${item.category}">
      <img src="${item.src}" alt="${item.title}" loading="lazy" data-index="${i}">
      <div class="overlay">
        <span class="spec-badge inline-block mb-2 w-fit">${item.badge}</span>
        <p class="text-white text-sm font-semibold">${item.title}</p>
        <p class="text-white/50 text-xs font-mono uppercase tracking-wide">${categoryLabels[item.category]}</p>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('img').forEach(img => {
    img.addEventListener('click', () => openLightbox(img.src, img.alt));
  });
}

/* ---------------------------------------------------------------------- */
/* Gallery filtering                                                       */
/* ---------------------------------------------------------------------- */
function initGalleryFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('#galleryGrid .gallery-item').forEach(item => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('hide', !match);
      });
    });
  });
}

/* ---------------------------------------------------------------------- */
/* Lightbox                                                                */
/* ---------------------------------------------------------------------- */
function openLightbox(src, alt) {
  const lightbox = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  img.src = src;
  img.alt = alt;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

/* ---------------------------------------------------------------------- */
/* Mobile nav                                                              */
/* ---------------------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mobileNav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.innerHTML = open ? '<i class="fas fa-xmark"></i>' : '<i class="fas fa-bars"></i>';
  });
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', false);
      toggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
  });
}

/* ---------------------------------------------------------------------- */
/* Lead / quote form                                                       */
/* No backend is wired up yet — this validates input and shows a           */
/* confirmation. Connect it to a form service (e.g. Formspree, EmailJS)    */
/* or your own server endpoint to actually receive submissions.            */
/* ---------------------------------------------------------------------- */
function initQuoteForm() {
  const form = document.getElementById('quoteForm');
  const note = document.getElementById('formNote');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const checked = form.querySelectorAll('input[name="service"]:checked');
    if (checked.length === 0) {
      note.textContent = 'Please select at least one service.';
      note.style.color = '#DC2626';
      return;
    }
    note.style.color = '';
    note.textContent = 'Thanks — your request has been noted. We\'ll be in touch within 24 hours.';
    form.reset();
    document.querySelectorAll('.service-check .tile').forEach(t => t.classList.remove('checked'));
  });
}

/* ---------------------------------------------------------------------- */
/* Scroll reveal                                                           */
/* ---------------------------------------------------------------------- */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('in'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(el => observer.observe(el));
}

/* ---------------------------------------------------------------------- */
/* Sticky header shadow on scroll (subtle, purely cosmetic)                */
/* ---------------------------------------------------------------------- */
function initHeaderShadow() {
  const header = document.querySelector('header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 12 ? '0 8px 24px -12px rgba(0,0,0,0.4)' : 'none';
  });
}

/* ---------------------------------------------------------------------- */
/* Init                                                                    */
/* ---------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  renderGallery();
  initGalleryFilters();
  initMobileNav();
  initQuoteForm();
  initScrollReveal();
  initHeaderShadow();

  document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox')?.addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
});
