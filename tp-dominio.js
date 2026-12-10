/* Il sito pubblico è solo su travelpodcasting.it. GitHub Pages resta attivo perché Cloudflare legge
   le pagine da lì, ma chi apre l'indirizzo balestripietro-commits.github.io viene mandato subito
   alla stessa pagina sul dominio nuovo. Su travelpodcasting.it questo script non fa nulla. */
(function () {
  if (location.hostname !== "balestripietro-commits.github.io") return;
  var prefix = "/landing-page-travel-podcasting/";
  var path = location.pathname.indexOf(prefix) === 0 ? location.pathname.slice(prefix.length) : "";
  location.replace("https://travelpodcasting.it/" + path + location.search + location.hash);
})();
