/* A1 Event Management demo interactions */
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-link');
  const backToTop = document.getElementById('back-to-top');
  const form = document.getElementById('enquiry-form');
  const formStatus = document.getElementById('form-status');
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = lightbox.querySelector('img');
  const lightboxClose = lightbox.querySelector('.lightbox-close');
  const whatsappNumber = '917533946615';

  // Mobile navigation
  function closeMenu() {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    document.body.classList.remove('menu-open');
  }

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    navLinks.classList.toggle('open', !isOpen);
    document.body.classList.toggle('menu-open', !isOpen);
  });

  navItems.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeMenu();
      closeLightbox();
    }
  });

  // Reveal sections as they enter the viewport
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  // Highlight the navigation item for the visible section
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navItems.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // Back-to-top visibility and smooth return
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 550);
  }, { passive: true });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Gallery lightbox
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const fullImage = item.dataset.full;
      if (!fullImage) return;
      lightboxImage.src = fullImage;
      lightboxImage.alt = item.querySelector('img')?.alt || 'Gallery image';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lightbox-open');
      lightboxClose.focus();
    });
  });

  function closeLightbox() {
    if (!lightbox.classList.contains('open')) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    lightboxImage.src = '';
  }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) closeLightbox();
  });

  // Enquiry form: validate, then prepare a WhatsApp message
  form.addEventListener('submit', event => {
    event.preventDefault();
    formStatus.textContent = '';

    if (!form.reportValidity()) {
      formStatus.textContent = 'Please check the required fields and try again.';
      return;
    }

    const data = new FormData(form);
    const details = [
      'Hello A1 Event Management,',
      'I would like to enquire about an event.',
      '',
      `Name: ${data.get('name').trim()}`,
      `Phone: ${data.get('phone').trim()}`,
      `Event Type: ${data.get('event')}`,
      `Event Date: ${data.get('date') || 'Not decided'}`,
      `Event Location: ${data.get('location').trim() || 'Not provided'}`,
      `Message: ${data.get('message').trim() || 'No additional message'}`
    ];
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(details.join('\n'))}`;
    formStatus.textContent = 'Opening WhatsApp with your enquiry...';
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  // Current year in footer
  document.getElementById('year').textContent = new Date().getFullYear();
});
