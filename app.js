const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');

function closeMenu() {
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Open navigation');
  navigation?.classList.remove('open');
}

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('open', !isOpen);
});

navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});
document.addEventListener('click', (event) => {
  if (navigation?.classList.contains('open') && !navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
});

// Program cards progressively reveal the specific focus areas described in the profile.
document.querySelectorAll('.card-more').forEach((button) => {
  button.addEventListener('click', () => {
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!isOpen));
    button.innerHTML = `${isOpen ? 'Explore focus areas' : 'Hide focus areas'} <span aria-hidden="true">+</span>`;
    const details = button.closest('.program-card').querySelector('.card-details');
    details.hidden = isOpen;
    button.closest('.program-card').classList.toggle('is-open', !isOpen);
  });
});

document.querySelectorAll('.year, #year').forEach((year) => {
  year.textContent = new Date().getFullYear();
});

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  const values = new FormData(contactForm);
  const subject = `${values.get('topic')} — ${values.get('name')}`;
  const body = [
    `Hello RISE-CF,`,
    '',
    String(values.get('message')),
    '',
    `Name: ${values.get('name')}`,
    `Reply to: ${values.get('email')}`,
  ].join('\n');
  const mailto = `mailto:info@rise-cfssd.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  formStatus.textContent = 'Your message is ready in your email app. Please review and send it there.';
  window.location.href = mailto;
});
