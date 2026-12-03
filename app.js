/* Face Value — site behavior.
 * 1. Section navigation: top menu, right-side dots, progress bar, active-section tracking.
 * 2. Elastic section boundaries: rubber-band resistance + spring snap at each "Switching feed" divider.
 * 3. Polls: opening/closing poll + "Would you accept it here?" cards, stored in Supabase (see config.js).
 */
(function () {
  'use strict';

  var scroller = document.getElementById('scroller');
  var sections = Array.prototype.slice.call(document.querySelectorAll('.sec'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[data-sec]'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.dot[data-sec]'));
  var progress = document.getElementById('progress');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Active section + progress ---------- */
  var active = -1;
  function updateActive() {
    var line = scroller.scrollTop + scroller.clientHeight * 0.4;
    var idx = 0;
    sections.forEach(function (sec, k) { if (sec.offsetTop <= line) idx = k; });
    var max = Math.max(scroller.scrollHeight - scroller.clientHeight, 1);
    progress.style.width = Math.round(scroller.scrollTop / max * 100) + '%';
    if (idx === active) return;
    active = idx;
    navLinks.forEach(function (a) { a.classList.toggle('active', Number(a.dataset.sec) === idx); });
    dots.forEach(function (a) { a.classList.toggle('active', Number(a.dataset.sec) === idx); });
  }

  /* ---------- 2. Elastic boundaries ---------- */
  var anim = 0, springing = false, lock = 0, settleTimer = 0, lastTop = 0, dirDown = true;

  function zone() {
    var vh = scroller.clientHeight, y = scroller.scrollTop;
    var bands = scroller.querySelectorAll('.band');
    for (var i = 0; i < bands.length; i++) {
      var b = bands[i];
      var back = b.offsetTop - vh;              // end of the current section sits at the bottom of the screen
      var fwd = b.offsetTop + b.offsetHeight;   // start of the next section sits at the top of the screen
      if (y >= back - 1 && y <= fwd + 1) return { back: back, fwd: fwd, y: y, T: Math.max(24, b.offsetHeight * 0.5) };
    }
    return null;
  }

  function animateTo(to, dur, ease) {
    var from = scroller.scrollTop, d = to - from, t0 = performance.now();
    if (Math.abs(d) < 2) return;
    if (reduceMotion) { scroller.scrollTo({ top: to, behavior: 'instant' }); return; }
    cancelAnimationFrame(anim); clearTimeout(settleTimer);
    springing = true; lock = Date.now() + dur + 250;
    function step(now) {
      var t = Math.min(1, (now - t0) / dur);
      scroller.scrollTo({ top: from + d * ease(t), behavior: 'instant' });
      if (t < 1) anim = requestAnimationFrame(step); else { springing = false; lastTop = scroller.scrollTop; }
    }
    anim = requestAnimationFrame(step);
  }
  var easeBack = function (t) { var c1 = 1.1, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
  var easeInOut = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  function spring(to) { animateTo(to, 600, easeBack); }

  // Wheel: rubber-band resistance inside a divider zone, then snap once half the divider is showing.
  scroller.addEventListener('wheel', function (e) {
    if (springing || Date.now() < lock) { e.preventDefault(); return; }
    var z = zone(); if (!z) return;
    var d = Math.max(-100, Math.min(100, e.deltaY)), down = d > 0, T = z.T;
    if ((down && z.y >= z.fwd - 1) || (!down && z.y <= z.back + 1)) return;
    e.preventDefault();
    dirDown = down;
    if (z.y > z.back + T && z.y < z.fwd - T) { spring(down ? z.fwd : z.back); return; }
    var pulled = down ? (z.y - z.back) / T : (z.fwd - z.y) / T;
    if (pulled < 0 || pulled > 1) { spring(down ? z.fwd : z.back); return; }
    // Resistance: moves less the further you pull (30% lighter than the original tuning).
    var ny = z.y + d * (0.3 + 0.7 * Math.max(0.18, 0.55 * (1 - pulled)));
    var after = down ? (ny - z.back) / T : (z.fwd - ny) / T;
    if (after >= 1) { spring(down ? z.fwd : z.back); return; }
    scroller.scrollTo({ top: ny, behavior: 'instant' });
  }, { passive: false });

  // Touch: native scrolling, then spring to the nearest edge when the finger lifts.
  scroller.addEventListener('touchstart', function () {
    if (springing) { cancelAnimationFrame(anim); springing = false; lock = 0; }
  }, { passive: true });

  function settle() {
    var z = zone(); if (!z) return;
    if (z.y <= z.back + 2 || z.y >= z.fwd - 2) return;
    var to;
    if (z.y < z.back + z.T) to = z.back;
    else if (z.y > z.fwd - z.T) to = z.fwd;
    else to = dirDown ? z.fwd : z.back;
    spring(to);
  }

  scroller.addEventListener('scroll', function () {
    if (!springing) {
      if (scroller.scrollTop !== lastTop) dirDown = scroller.scrollTop > lastTop;
      clearTimeout(settleTimer);
      settleTimer = setTimeout(settle, 160);
    }
    lastTop = scroller.scrollTop;
    updateActive();
  }, { passive: true });

  // In-page links (menu, dots, dividers, buttons): glide to the target.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var target = document.getElementById(a.getAttribute('href').slice(1));
    if (!target || !scroller.contains(target)) return;
    e.preventDefault();
    var to = Math.min(target.offsetTop, scroller.scrollHeight - scroller.clientHeight);
    var dist = Math.abs(to - scroller.scrollTop);
    animateTo(to, Math.min(900, 350 + dist * 0.15), easeInOut);
    history.replaceState(null, '', '#' + target.id);
  });

  /* ---------- 3. Polls ---------- */
  var cfg = window.FACE_VALUE_CONFIG || {};
  var online = Boolean(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY);
  var LABELS = { strongly_agree: 'Strongly agree', agree: 'Agree', unsure: 'Unsure', disagree: 'Disagree', strongly_disagree: 'Strongly disagree' };
  var ORDER = ['strongly_agree', 'agree', 'unsure', 'disagree', 'strongly_disagree'];

  function store(key, val) { try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (err) { return null; } }
  var sessionId = store('fv_session');
  if (!sessionId) {
    sessionId = (window.crypto && crypto.randomUUID) ? crypto.randomUUID()
      : 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, function () { return (Math.random() * 16 | 0).toString(16); });
    store('fv_session', sessionId);
  }
  var picks = {};
  try { picks = JSON.parse(store('fv_picks') || '{}'); } catch (err) { picks = {}; }

  function api(path, opts) {
    opts = opts || {};
    opts.headers = Object.assign({
      apikey: cfg.SUPABASE_ANON_KEY,
      Authorization: 'Bearer ' + cfg.SUPABASE_ANON_KEY,
      'Content-Type': 'application/json'
    }, opts.headers || {});
    return fetch(cfg.SUPABASE_URL.replace(/\/$/, '') + '/rest/v1/' + path, opts);
  }

  function sendVote(poll, choice) {
    if (!online) return Promise.resolve();
    return api('votes', {
      method: 'POST',
      headers: { Prefer: 'return=minimal' },
      body: JSON.stringify({ session_id: sessionId, poll: poll, choice: choice })
    }).catch(function () {});
  }

  function loadResults() {
    if (!online) return Promise.resolve(null);
    return api('rpc/poll_results', { method: 'POST', body: '{}' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
  }

  function paintButtons() {
    document.querySelectorAll('[data-poll][data-choice]').forEach(function (b) {
      var on = picks[b.dataset.poll] === b.dataset.choice;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var saved = document.getElementById('first-saved');
    if (picks.before) {
      saved.hidden = false;
      saved.textContent = 'Saved: ' + LABELS[picks.before] + ". We'll ask again at the end so you can see if anything changed.";
    }
    var cmp = document.getElementById('compare');
    if (picks.after) {
      cmp.hidden = false;
      if (!picks.before) cmp.textContent = 'You answered: ' + LABELS[picks.after] + '. Take the first poll to compare.';
      else if (picks.before === picks.after) cmp.textContent = 'No change: ' + LABELS[picks.after] + ', same as when you started.';
      else cmp.textContent = 'You moved from "' + LABELS[picks.before] + '" to "' + LABELS[picks.after] + '".';
    }
  }

  function paintResults(rows) {
    var note = document.getElementById('results-note');
    if (!rows) {
      if (!online && (picks.after || picks.before)) note.textContent = 'Live results appear once the poll database is connected.';
      return;
    }
    var counts = {};
    rows.forEach(function (r) { (counts[r.poll] = counts[r.poll] || {})[r.choice] = Number(r.n); });

    function column(poll, el) {
      var c = counts[poll] || {}, total = 0;
      ORDER.forEach(function (k) { total += c[k] || 0; });
      el.innerHTML = '';
      ORDER.forEach(function (k) {
        var pct = total ? Math.round((c[k] || 0) / total * 100) : 0;
        var row = document.createElement('div'); row.className = 'res-row';
        var name = document.createElement('span'); name.textContent = LABELS[k];
        var bar = document.createElement('span'); bar.className = 'res-bar';
        var fill = document.createElement('i'); fill.style.width = pct + '%'; bar.appendChild(fill);
        var num = document.createElement('span'); num.textContent = pct + '%';
        row.appendChild(name); row.appendChild(bar); row.appendChild(num); el.appendChild(row);
      });
      return total;
    }
    if (picks.after) {
      var nb = column('before', document.getElementById('res-before'));
      var na = column('after', document.getElementById('res-after'));
      document.getElementById('results').hidden = false;
      note.textContent = nb + ' visitors answered at the start, ' + na + ' at the end.';
    }
    document.querySelectorAll('.scen-count').forEach(function (el) {
      var poll = el.dataset.for, c = counts[poll] || {};
      if (!picks[poll]) return;
      var yes = c.yes || 0, no = c.no || 0, total = yes + no;
      el.textContent = total ? Math.round(yes / total * 100) + '% of ' + total + ' visitors said yes' : '';
    });
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button[data-poll][data-choice]');
    if (!b) return;
    picks[b.dataset.poll] = b.dataset.choice;
    store('fv_picks', JSON.stringify(picks));
    paintButtons();
    sendVote(b.dataset.poll, b.dataset.choice).then(loadResults).then(paintResults);
  });

  paintButtons();
  if (Object.keys(picks).length) loadResults().then(paintResults);
  updateActive();
})();
