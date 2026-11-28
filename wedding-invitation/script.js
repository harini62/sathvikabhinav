(function () {
  var C = window.WEDDING, $ = function (id) { return document.getElementById(id); };
  function esc(t) { return String(t || '').replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function p(x) { return String(x).padStart(2, '0'); }
  var main = C.events[C.events.length - 1];
  document.title = C.bride + ' & ' + C.groom + ' · Wedding Invitation';

  // ----- hero text on the artwork -----
  $('hero').innerHTML =
    '<div class="t1">' + esc(C.tagline) + '</div>' +
    '<div class="nm">' + esc(C.bride) + '<i>&amp;</i>' + esc(C.groom) + '</div>' +
    '<div class="rq">' + esc(C.invite[0]) + '<br>' + esc(C.invite[1]) + '</div>' +
    '<div class="dt">' + esc((main.day + ' • ' + main.date).toUpperCase()) + '</div>' +
    '<div class="mh">MUHURTHAM AT ' + esc(main.time) + '</div>' +
    '<div class="vn">' + esc(main.venue.toUpperCase()) + '</div>' +
    '<div class="ad">' + esc(main.address) + '</div>' +
    (main.note ? '<div class="lf">' + esc(main.note) + '</div>' : '');

  // ----- events -----
  function ev(e) {
    var q = encodeURIComponent(e.venue + ' ' + e.address);
    return '<div class="ev"><h3>' + esc(e.title) + '</h3>' +
      '<div class="l">' + esc(e.day) + ', ' + esc(e.date) + (e.time ? '<br>' + esc(e.time) : '') + '</div>' +
      '<div class="v">' + esc(e.venue.toUpperCase()) + '</div><div class="a">' + esc(e.address) + '</div>' +
      '<a class="btn o" target="_blank" rel="noopener" href="' + (e.map || 'https://www.google.com/maps/search/?api=1&query=' + q) + '">Open in Maps</a></div>';
  }
  $('main').innerHTML =
    '<section class="reveal"><div class="glass"><div class="cin">Counting down to forever</div>' +
    '<div class="cd"><div><b id="d">--</b><small>Days</small></div><div><b id="h">--</b><small>Hrs</small></div><div><b id="m">--</b><small>Min</small></div><div><b id="s">--</b><small>Sec</small></div></div>' +
    '<p id="cdmsg" style="font-style:italic;margin:4px 0 0"></p></div></section>' +
    '<section class="reveal"><div class="glass"><div class="cin">The celebrations</div><h2>Join us for</h2>' +
    C.events.map(ev).join('') + '<a class="btn" id="cal" href="#">Add wedding to calendar</a></div></section>' +
    '<section class="reveal"><div class="glass"><div class="cin">Kindly reply</div><h2>Will you join us?</h2>' +
    '<form id="f"><label for="n">Your name</label><input type="text" id="n" required autocomplete="name">' +
    '<label for="g">Number of guests</label><input type="number" id="g" min="1" max="20" value="1">' +
    '<label>Will you attend?</label><div class="opts">' +
    '<label><input type="radio" name="a" value="joyfully attending" checked><span>Joyfully attending</span></label>' +
    '<label><input type="radio" name="a" value="unable to attend"><span>Regretfully can’t</span></label></div>' +
    '<div style="text-align:center"><button class="btn" type="submit">Send RSVP on WhatsApp</button></div></form></div></section>' +
    '<section class="reveal"><div class="glass"><div class="cin">With gratitude</div><h2>Your blessings mean the world</h2>' +
    '<p>' + esc(C.thanks) + '</p><div class="foot">' + esc(C.bride) + ' &amp; ' + esc(C.groom) + '</div></div></section>';

  // ----- countdown -----
  var t = new Date(C.dateISO).getTime();
  function tick() {
    var l = t - Date.now(), k;
    if (l <= 0) { ['d','h','m','s'].forEach(function (i) { $(i).textContent = '00'; }); $('cdmsg').textContent = 'Today is the day!'; return; }
    $('d').textContent = p(Math.floor(l / 864e5)); $('h').textContent = p(Math.floor(l / 36e5) % 24);
    $('m').textContent = p(Math.floor(l / 6e4) % 60); $('s').textContent = p(Math.floor(l / 1e3) % 60);
  }
  tick(); setInterval(tick, 1000);

  // ----- RSVP via WhatsApp -----
  $('f').addEventListener('submit', function (e) {
    e.preventDefault();
    var a = document.querySelector('input[name=a]:checked').value;
    var msg = 'Hi ' + C.bride + ' & ' + C.groom + '! This is ' + $('n').value + ' – ' + a +
      (a === 'joyfully attending' ? ' (' + $('g').value + ' guest(s))' : '') + ' for your wedding on ' + main.date + '. Congratulations!';
    window.open('https://wa.me/9502627940' + (C.rsvpWhatsApp || '') + '?text=' + encodeURIComponent(msg), '_blank');
  });

  // ----- add to calendar -----
  $('cal').addEventListener('click', function (e) {
    e.preventDefault();
    function z(d) { return d.toISOString().replace(/[-:]|\.\d{3}/g, ''); }
    var s = new Date(C.dateISO), en = new Date(s.getTime() + 4 * 36e5);
    var ics = 'BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nDTSTART:' + z(s) + '\nDTEND:' + z(en) +
      '\nSUMMARY:' + C.bride + ' & ' + C.groom + ' Wedding\nLOCATION:' + (main.venue + ', ' + main.address).replace(/,/g, '\\,') + '\nEND:VEVENT\nEND:VCALENDAR';
    window.open('data:text/calendar;charset=utf-8,' + encodeURIComponent(ics));
  });

  // ----- reveal on scroll -----
  var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) x.target.classList.add('in'); }); }, { threshold: .1 });
  document.querySelectorAll('.reveal').forEach(function (r) { io.observe(r); });

  // ----- background tiles (mirrored repeats, scroll with page) -----
  var tl = $('tiles'), pg = $('page');
  function tiles() {
    var th = pg.offsetWidth * 761 / 542, n = Math.ceil(pg.offsetHeight / th) + 1;
    if (tl.children.length === n) return; tl.innerHTML = '';
    for (var i = 0; i < n; i++) { var d = document.createElement('div'); d.className = 'tile' + (i % 2 ? ' fl' : ''); tl.appendChild(d); }
  }
  tiles(); addEventListener('resize', tiles); addEventListener('load', tiles); setTimeout(tiles, 600);

  // ----- drifting petals & gold dust -----
  var cv = $('pet'), cx = cv.getContext('2d'), P = [], W, H;
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
    function rs() { W = cv.width = innerWidth; H = cv.height = innerHeight; } rs(); addEventListener('resize', rs);
    var cols = ['#e8741a', '#d6381f', '#f2a31b', '#f4a6b8'];
    for (var i = 0; i < 26; i++) P.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: 3 + Math.random() * 5, v: .4 + Math.random() * .8, w: Math.random() * 6, a: Math.random() * 6, c: cols[i % 4], g: i % 3 === 0 });
    (function loop() {
      cx.clearRect(0, 0, W, H);
      P.forEach(function (q) {
        q.y += q.v; q.w += .02; q.a += .03; q.x += Math.sin(q.w) * .7 + .15;
        if (q.y > H + 10) { q.y = -10; q.x = Math.random() * W; } if (q.x > W + 10) q.x = -10;
        cx.save(); cx.translate(q.x, q.y); cx.rotate(q.a); cx.globalAlpha = q.g ? .55 + .4 * Math.sin(q.w * 3) : .8;
        cx.fillStyle = q.g ? '#ffd36b' : q.c; cx.beginPath();
        if (q.g) cx.arc(0, 0, 1.6, 0, 7); else cx.ellipse(0, 0, q.r, q.r * .5, 0, 0, 7);
        cx.fill(); cx.restore();
      });
      requestAnimationFrame(loop);
    })();
  }
})();
