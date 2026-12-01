(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var videos = Array.prototype.slice.call(document.querySelectorAll('video'));
  var lazy = videos.filter(function (v) { return v.hasAttribute('data-inview'); });

  if (reduce) {
    // No autoplay: every video shows its poster and plays on click (native controls).
    videos.forEach(function (v) { v.removeAttribute('autoplay'); v.pause(); v.setAttribute('controls', ''); });
  } else {
    // Clips play only while they are on screen.
    lazy.forEach(function (v) { v.removeAttribute('controls'); });
    var play = function (v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) play(e.target); else e.target.pause(); });
      }, { threshold: 0.25 });
      lazy.forEach(function (v) { io.observe(v); });
    } else {
      lazy.forEach(play);
    }
  }

  // Copy button for the BibTeX entry.
  Array.prototype.forEach.call(document.querySelectorAll('button[data-copy]'), function (b) {
    b.addEventListener('click', function () {
      var text = document.getElementById(b.getAttribute('data-copy')).textContent;
      var done = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1600); };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done);
      } else {
        var t = document.createElement('textarea');
        t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
        document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); done(); } catch (err) {}
        document.body.removeChild(t);
      }
    });
  });
})();
