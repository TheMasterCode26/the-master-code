/* Cielo estrellado de la animación inicial de Rusty Orbit (portado de montaCielo, v2.js del juego).
   Las estrellas se pintan una vez; las tres capas solo se deslizan con CSS. */
(function () {
  var cols = ['#ffffff', '#cfe8ff', '#ffe9c4', '#d9c8ff'];
  document.querySelectorAll('.art.lands').forEach(function (scene) {
    var host = scene.closest('.slide'); if (!host) return;
    var w = document.createElement('div'); w.className = 'ro-cielo'; w.setAttribute('aria-hidden', 'true'); host.prepend(w);
    var ancho = 0, alto = 0;
    function pinta() {
      var r = host.getBoundingClientRect(), W = Math.max(320, Math.round(r.width)), H = Math.max(200, Math.round(r.height));
      if (W === ancho && Math.abs(H - alto) < 120) return;
      ancho = W; alto = H; w.innerHTML = '';
      var dpr = Math.min(1.5, window.devicePixelRatio || 1), k = W * H / 100000;
      function capa(n, rmin, rmax, cls, cruz) {
        var c = document.createElement('canvas'); c.width = W * 2 * dpr; c.height = H * dpr; c.className = 'ro-cielo-c ' + cls;
        var x = c.getContext('2d');
        for (var i = 0; i < n; i++) {
          var px = Math.random() * W, py = Math.random() * H, rr = (rmin + Math.random() * (rmax - rmin)) * dpr;
          x.globalAlpha = .45 + Math.random() * .55; x.fillStyle = cols[i % 4];
          [px, px + W].forEach(function (xx) {
            x.beginPath(); x.arc(xx * dpr, py * dpr, rr, 0, 6.283); x.fill();
            if (cruz && rr > 1.3 * dpr) { x.globalAlpha = .5; x.fillRect(xx * dpr - rr * 3, py * dpr - .5, rr * 6, 1); x.fillRect(xx * dpr - .5, py * dpr - rr * 3, 1, rr * 6); }
          });
        }
        w.appendChild(c);
      }
      capa(Math.round(70 * k), .35, .9, 'lejos'); capa(Math.round(30 * k), .7, 1.5, 'medio'); capa(Math.round(9 * k), 1.2, 2.2, 'cerca', 1);
    }
    pinta();
    var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(pinta, 250); });
    window.addEventListener('load', pinta);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    (function fuga() {
      if (!document.hidden && getComputedStyle(host).visibility === 'visible') {
        var f = document.createElement('i'); f.className = 'fugaz';
        f.style.left = (30 + Math.random() * 65) + '%'; f.style.top = (Math.random() * 40) + '%';
        w.appendChild(f); setTimeout(function () { f.remove(); }, 1400);
      }
      setTimeout(fuga, 3000 + Math.random() * 4000);
    })();
  });
})();
