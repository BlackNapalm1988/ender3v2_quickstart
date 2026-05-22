
const current = document.body.dataset.page;
document.querySelectorAll('.top-nav a').forEach(a => {
  if (a.dataset.page === current) a.classList.add('active');
});
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.top-nav');
if (toggle) {
  toggle.addEventListener('click', () => nav.classList.toggle('open'));
}
