/* s3 Accuracy: "Run the scan" race. Real time: 6.2 s vs about 7.4 s (Cook et al., +20%). */
(function () {
  var btn = document.getElementById('acc-run');
  if (!btn) return;
  var lanes = [
    { fill: document.getElementById('acc-fill-a'), label: document.getElementById('acc-time-a'), secs: 6.2 },
    { fill: document.getElementById('acc-fill-b'), label: document.getElementById('acc-time-b'), secs: 7.4 }
  ];
  var max = 7.4, raf = 0;
  function show(l, e) {
    l.fill.style.width = (e / max * 100) + '%';
    l.label.textContent = e.toFixed(1) + ' s';
  }
  btn.addEventListener('click', function () {
    cancelAnimationFrame(raf);
    // Always real time, even with "Reduce motion" on: the length of the wait is the point.
    btn.disabled = true;
    var t0 = performance.now();
    function tick(now) {
      var t = (now - t0) / 1000, done = true;
      lanes.forEach(function (l) {
        show(l, Math.min(t, l.secs));
        if (t < l.secs) done = false;
      });
      if (!done) raf = requestAnimationFrame(tick);
      else { btn.disabled = false; btn.textContent = '↻ Run again'; }
    }
    raf = requestAnimationFrame(tick);
  });
})();
