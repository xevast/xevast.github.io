/* Accessible account-control labels. */
document.addEventListener('DOMContentLoaded', () => {
  const account = document.querySelector('.header-account-control');
  if (account) { account.removeAttribute('title'); account.setAttribute('aria-label','Account: Login or Sign Up'); }
  account?.querySelectorAll('[title]').forEach(el => el.removeAttribute('title'));
});
