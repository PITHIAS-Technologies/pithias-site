// Used only on the English top page (/).
// Visitors whose browser's first language is Japanese, arriving from outside this site,
// are sent to /ja/. Visitors who come from inside the site (e.g. clicked "English") stay.
// No cookies, no storage.
(function () {
  try {
    var first = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    if (!/^ja\b/i.test(first)) return;
    var ref = document.referrer;
    if (ref) {
      try { if (new URL(ref).host === location.host) return; } catch (e) {}
    }
    location.replace('/ja/' + location.search + location.hash);
  } catch (e) {}
})();
