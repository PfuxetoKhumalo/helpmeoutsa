const whatsappNumber = '27838622526';

function getWhatsAppUrl(service) {
  const message = `Hi Helpmeout, I would like to get started with ${service}.`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  document.body.classList.toggle('menu-open', isOpen);
});

document.querySelectorAll('.nav-links a:not(.nav-cta)').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  });
});

document.querySelectorAll('.js-whatsapp').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const service = link.dataset.service || 'a R100 service';
    window.open(getWhatsAppUrl(service), '_blank', 'noopener,noreferrer');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();
