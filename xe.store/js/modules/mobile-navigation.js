/* Mobile navigation close and Escape-key behavior. */
document.addEventListener('DOMContentLoaded', () => {
  const menu = document.getElementById('mobile-menu-toggle');
  if (!menu) return;
  document.querySelectorAll('.mobile-nav-item').forEach(item => item.addEventListener('click', () => { menu.checked = false; }));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.checked) menu.checked = false; });
});
