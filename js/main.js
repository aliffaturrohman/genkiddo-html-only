// GenKiddo HTML-only - Main JS

// ========== NAVBAR SCROLL ==========
(function() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  let lastScroll = 0;
  let scrollTimeout;

  window.addEventListener('scroll', function() {
    const currentScroll = window.scrollY;

    if (currentScroll > lastScroll && currentScroll > 50) {
      navbar.classList.add('navbar-hidden');
    }

    if (scrollTimeout) clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(function() {
      navbar.classList.remove('navbar-hidden');
    }, 400);

    lastScroll = currentScroll;
  });
})();

// ========== MOBILE MENU ==========
(function() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!toggleBtn || !menu) return;

  toggleBtn.addEventListener('click', function() {
    const isOpen = menu.style.display === 'block';
    menu.style.display = isOpen ? 'none' : 'block';
    toggleBtn.innerHTML = isOpen
      ? '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24"><path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>'
      : '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24"><path fill="currentColor" d="M6.4 19L5 17.6l5.6-5.6L5 6.4L6.4 5l5.6 5.6L17.6 5L19 6.4L13.4 12l5.6 5.6l-1.4 1.4l-5.6-5.6z"/></svg>';
  });

  // Close menu on link click
  menu.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      menu.style.display = 'none';
      toggleBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24"><path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>';
    });
  });
})();

// ========== AUTH STUFF ==========
(function() {
  const token = localStorage.getItem('genkiddo_token');
  const userStr = localStorage.getItem('genkiddo_user');
  const loginBtns = document.querySelectorAll('.auth-login-btn');
  const dashboardBtns = document.querySelectorAll('.auth-dashboard-btn');
  const logoutBtns = document.querySelectorAll('.auth-logout-btn');

  if (token && userStr) {
    loginBtns.forEach(function(el) { el.style.display = 'none'; });
    dashboardBtns.forEach(function(el) { el.style.display = 'inline-flex'; });
    logoutBtns.forEach(function(el) { el.style.display = 'inline-flex'; });
  } else {
    loginBtns.forEach(function(el) { el.style.display = 'inline-flex'; });
    dashboardBtns.forEach(function(el) { el.style.display = 'none'; });
    logoutBtns.forEach(function(el) { el.style.display = 'none'; });
  }

  logoutBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      localStorage.removeItem('genkiddo_token');
      localStorage.removeItem('genkiddo_user');
      window.location.href = '/webapp-genkiddo-html-only/';
    });
  });
})();

// ========== SCROLL TO SECTION ==========
function scrollToSection(id) {
  var section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
