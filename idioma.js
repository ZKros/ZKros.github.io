// Idioma da página (pt/en). Carregado no <head> sem defer: define o idioma antes da página
// aparecer, para não piscar no idioma errado. Fica num arquivo, e não inline, para a
// Content-Security-Policy poder exigir script-src 'self'.
(function () {
  var p = new URLSearchParams(location.search).get('lang');
  var s = null; try { s = localStorage.getItem('lang'); } catch (e) {}
  var nav = (navigator.language || 'pt').toLowerCase().indexOf('pt') === 0 ? 'pt' : 'en';
  var l = (p === 'en' || p === 'pt') ? p : (s === 'en' || s === 'pt') ? s : nav;
  document.documentElement.setAttribute('data-lang', l);
  document.documentElement.lang = l === 'en' ? 'en' : 'pt-BR';

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        var l = b.getAttribute('data-set-lang');
        document.documentElement.setAttribute('data-lang', l);
        document.documentElement.lang = l === 'en' ? 'en' : 'pt-BR';
        try { localStorage.setItem('lang', l); } catch (e) {}
        var u = new URL(location.href); u.searchParams.set('lang', l); history.replaceState(null, '', u);
      });
    });
  });
})();
