const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const requestForm = document.getElementById('requestForm');
const formMessage = document.getElementById('formMessage');
requestForm.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(requestForm);
  const subject = encodeURIComponent(`Lyari Cafe ${data.get('type')} request`);
  const body = encodeURIComponent(
`Name: ${data.get('name')}\nPhone: ${data.get('phone')}\nEmail: ${data.get('email')}\nRequest type: ${data.get('type')}\nGuests: ${data.get('guests')}\nPreferred date & time: ${data.get('date')}\nNotes: ${data.get('notes')}`
  );
  formMessage.textContent = 'Your email app will open with your request. Please send the email to complete your inquiry.';
  window.location.href = `mailto:info@lyaricafe.com?subject=${subject}&body=${body}`;
});
