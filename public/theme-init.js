(function () {
  try {
    var t = localStorage.getItem('portfolio_theme');
    if (t === 'dark') {
      document.documentElement.classList.add('dark');
    }
    var l = localStorage.getItem('portfolio_lang');
    if (l === 'bn') {
      document.documentElement.lang = 'bn';
    }
  } catch (e) {
    // ignore storage errors
  }
})();
