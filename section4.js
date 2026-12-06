/* s4 Privacy: "A day in 2030". As each step scrolls into the middle of the screen,
   it lights up, stamps "Face scanned", and the sticky panel updates the clock, place and scan count. */
(function () {
  var steps = Array.prototype.slice.call(document.querySelectorAll('.trip-step'));
  if (!steps.length) return;
  var ICONS = {
    plane: '<svg viewBox="0 0 24 24"><path d="M2 16l20-6-20-6 4 6-4 6zM6 10h8"/></svg>',
    street: '<svg viewBox="0 0 24 24"><path d="M4 21V9l4-3 4 3v12M12 21V5l4-2 4 2v16M2 21h20"/><path d="M15 9h2M15 13h2M7 12h2"/></svg>',
    stadium: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="9" rx="9" ry="4"/><path d="M3 9v6c0 2.2 4 4 9 4s9-1.8 9-4V9"/></svg>',
    crowd: '<svg viewBox="0 0 24 24"><circle cx="7" cy="8" r="2.5"/><circle cx="17" cy="8" r="2.5"/><circle cx="12" cy="6" r="2.5"/><path d="M2 20c.5-3.5 2.5-5.5 5-5.5M22 20c-.5-3.5-2.5-5.5-5-5.5M7 20c.5-4 2.5-6 5-6s4.5 2 5 6"/></svg>',
    home: '<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9H3z"/><path d="M9 20v-6h6v6"/></svg>'
  };
  var root = document.getElementById('scroller');
  var clock = document.getElementById('trip-clock'), place = document.getElementById('trip-place');
  var icon = document.getElementById('trip-icon'), countEl = document.getElementById('trip-count');
  var trail = document.getElementById('trip-trail');
  icon.innerHTML = ICONS.home;
  var current = -1;

  function render(idx) {
    if (idx === current) return;
    current = idx;
    var scans = 0;
    trail.innerHTML = '';
    steps.forEach(function (s, k) {
      s.classList.toggle('on', k === idx);
      if (k > idx) return;
      if (s.dataset.scan === '1') scans++;
      var li = document.createElement('li');
      li.className = s.dataset.scan === '1' ? 'scan' : 'skip';
      li.textContent = s.dataset.time + ' ' + s.dataset.place;
      trail.appendChild(li);
    });
    if (idx < 0) { clock.textContent = '06:58'; place.textContent = 'Leaving home'; icon.innerHTML = ICONS.home; }
    else {
      var s = steps[idx];
      clock.textContent = s.dataset.time;
      place.textContent = s.dataset.place;
      icon.innerHTML = ICONS[s.dataset.icon] || ICONS.street;
    }
    if (countEl.textContent !== String(scans)) {
      countEl.textContent = scans;
      countEl.classList.add('bump');
      setTimeout(function () { countEl.classList.remove('bump'); }, 250);
    }
  }

  // The step crossing the middle of the visible area is the active one.
  function update() {
    var mid = root ? root.getBoundingClientRect().top + root.clientHeight / 2 : window.innerHeight / 2;
    var idx = -1;
    steps.forEach(function (s, k) { if (s.getBoundingClientRect().top <= mid) idx = k; });
    render(idx);
  }
  (root || window).addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
