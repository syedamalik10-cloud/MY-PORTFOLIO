let currentLang = localStorage.getItem('lang') || 'bn';

function translate() {
  document.querySelectorAll('[data-lang]').forEach(el => {
    const key = el.getAttribute('data-lang');
    if (translations[key] && translations[key][currentLang]) {
      el.innerHTML = translations[key][currentLang];
    }
  });
  document.documentElement.lang = currentLang;
}

function toggleLang() {
  currentLang = currentLang === 'bn' ? 'en' : 'bn';
  localStorage.setItem('lang', currentLang);
  translate();
}

document.addEventListener('DOMContentLoaded', () => {
  translate();

  const langBtn = document.getElementById('lang-toggle-btn');
  if (langBtn) {
    langBtn.addEventListener('click', toggleLang);
  }

  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      themeBtn.textContent = document.body.classList.contains('dark-mode')
        ? translations['theme-btn'][currentLang === 'bn' ? 'en' : 'bn']
        : translations['theme-btn'][currentLang];
    });
  }
});
