const toggleBtn = document.getElementById('themeToggle');
const body = document.body;
toggleBtn.addEventListener('click', () => {
  body.classList.toggle('dark');
  toggleBtn.textContent = body.classList.contains('dark') ? '☀️' : '🌙';
});
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Ваше повідомлення надіслано!');
});
