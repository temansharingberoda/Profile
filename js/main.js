/* ==========================================================
   Teman Sharing Beroda — main.js
   GSAP + ScrollTrigger + Lenis. Falls back gracefully if a
   library fails to load or the user prefers reduced motion.
   ========================================================== */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  var fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var motion = hasGsap && !reduce;
  var lenis = null;

  if (hasGsap) { gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true }); }

  /* ----------------------------------------------------------
     EVENT DATA
  ---------------------------------------------------------- */
  var CATS = { rolling: 'Rolling', sosial: 'Sosial & Lingkungan', komunitas: 'Komunitas', brand: 'Kolaborasi Brand', belajar: 'Belajar' };

  var EVENTS = [
    { d: '2026-11-15', date: 'November 2026', cat: 'komunitas', title: 'TSB Costume Parade 2026', partner: 'Kuningan City Mall', img: 'costume26', desc: 'Event tahunan yang mempertemukan inline skating, fashion, dan ekspresi diri. Tahun ini bertema "Vintage in Motion, Rolling Through The Decades" di Kuningan City Mall, Jakarta. Lebih dari sekadar kostum: wadah membangun percaya diri, merayakan keunikan, dan mempererat komunitas.' },
    { d: '2026-09-26', date: '26 September 2026', cat: 'belajar', title: 'TSB Sharing Session Vol.4', partner: 'Nutrihub by Nutrifood · Yesaya Christian (Brand Manager PT Nutrifood Indonesia)', img: 'nutri4', desc: 'Sesi berbagi di Nutrihub tentang menjaga gaya hidup sehat. Memberi wawasan dan perspektif baru agar member terdorong menerapkan kebiasaan yang lebih sehat dan seimbang.' },
    { d: '2026-09-12', date: 'September 2026', cat: 'rolling', title: 'Rolling Nusantara Vol.4', partner: 'Ayolinx · Orbit · Deep8', img: 'vol4', desc: '150 member TSB berkumpul untuk hari yang seru dan aktif di TMII. Skating sehat keliling TMII, ditambah permainan dan aktivitas interaktif. Hari ketika gerak, komunitas, budaya, dan kolaborasi bertemu di atas roda.' },
    { d: '2026-08-17', date: 'Agustus 2026', cat: 'brand', title: 'TSB Connect Decathlon', partner: 'Decathlon Pondok Indah', img: 'deca', desc: 'Kolaborasi dengan Decathlon Pondok Indah lewat permainan 17 Agustusan: dari game tim hingga aktivitas skating unik dengan sentuhan TSB. Bukan sekadar kompetisi, tapi kesempatan bergerak, tertawa, dan terhubung. Semangat yang sama: membuat olahraga lebih terbuka, inklusif, dan menyenangkan untuk semua.' },
    { d: '2026-07-20', date: 'Juli 2026', cat: 'brand', title: "TSB Connect with RTV · D'Hangout", partner: 'RTV', img: 'rtv', desc: "Kolaborasi dengan RTV di program komunitas perdana D'Hangout: permainan interaktif, kompetisi skating, dan obrolan tentang pertumbuhan inline skating serta komunitas di baliknya. Cara TSB mengenalkan budaya dan semangat inline skating ke audiens yang lebih luas." },
    { d: '2026-07-05', date: 'Juli 2026', cat: 'brand', title: 'TSB Connect with Cougar', partner: 'Cougar Urban Skate', img: 'cougar', desc: 'Kolaborasi dengan brand inline skating internasional Cougar Urban Skate untuk menghubungkan skena skating global dengan komunitas skating Indonesia yang terus tumbuh. Ada race dan kompetisi skating seru untuk member TSB dan para pecinta skating.' },
    { d: '2026-06-20', date: 'Juni 2026', cat: 'komunitas', title: 'Community Trip · 1st Anniversary', partner: 'Jambuluwuk Puncak, Bogor', img: 'trip', desc: '160 Temans berkumpul di Jambuluwuk Puncak, Bogor untuk akhir pekan penuh koneksi dan perayaan: permainan, penampilan, hingga syukuran. Karena di TSB, perjalanan bukan hanya soal skating, tapi tentang orang-orang yang kita temui.' },
    { d: '2026-05-23', date: '23 Mei 2026', cat: 'sosial', title: 'Mangrove Planting Initiative', partner: 'Lindungi Hutan', img: 'mangrove', desc: 'Bagian dari perayaan 1st Anniversary: 250 pohon mangrove berhasil ditanam untuk mendukung pemulihan ekosistem pesisir dan meningkatkan kesadaran aksi iklim. Komunitas yang kuat juga berarti ikut menjaga lingkungan agar lebih sehat.' },
    { d: '2026-05-08', date: '8 Mei 2026', cat: 'komunitas', title: 'Onboarding Member Batch 4', partner: 'BNI · L-Men · Garnier', img: 'batch4', desc: '150 peserta resmi disambut sebagai member Batch 4. Onboarding ini memperkenalkan komunitas, membangun koneksi bermakna, dan membuat member baru memulai perjalanan inline skating dengan percaya diri.' },
    { d: '2026-04-30', date: 'Maret – Mei 2026', cat: 'sosial', title: 'Photo & Video Challenge', partner: 'Fujifilm', img: 'challenge', desc: 'Bagian dari 1st Anniversary: tantangan foto dan video kreatif untuk menumbuhkan kesadaran lingkungan lewat komunitas skating. Mengajak peserta merayakan keindahan alam dan ruang publik, dengan tema "Rolling With Nature".' },
    { d: '2026-04-21', date: '21 April 2026', cat: 'komunitas', title: 'Kartini Day', partner: 'Taman Menteng', img: 'kartini', desc: 'TSB juga merayakan hari-hari besar nasional. Di perayaan Kartini, member berpartisipasi dengan interpretasi masing-masing atas pakaian tradisional Indonesia: meriah, penuh warna, dan kaya budaya.' },
    { d: '2026-04-12', date: '12 April 2026', cat: 'belajar', title: 'Workshop Konten', partner: 'Lumix · DOSS Indonesia', img: 'lumix', desc: 'Bagian dari seri 1st Anniversary: bukan hanya skill skating, tapi juga pertumbuhan kreatif member lewat pelatihan konten. Bersama Lumix dan DOSS Indonesia, member belajar membuat konten roller skating yang menarik dan berkualitas: storytelling, teknik visual, dan kreativitas digital.' },
    { d: '2026-04-03', date: '3 April 2026', cat: 'sosial', title: 'Donor Darah', partner: 'PMI Jakarta Pusat', img: 'donor', desc: 'Bagian dari perayaan 1st Anniversary: program donor darah bersama Palang Merah Indonesia. Selain membantu yang membutuhkan, kegiatan ini mengajak member sadar bahwa tindakan sederhana bisa menyelamatkan nyawa.' },
    { d: '2026-03-07', date: '7 Maret 2026', cat: 'rolling', title: 'Ngabuburoll with SHOWR', partner: 'SHOWR', img: 'showr', desc: 'Kolaborasi Ramadan: sesi ngabuburit sambil skating keliling kawasan budaya Taman Mini Indonesia Indah (TMII). Suasana interaktif dan menyenangkan sambil menunggu waktu berbuka.' },
    { d: '2026-03-03', date: '3 Maret 2026', cat: 'sosial', title: 'Ngabuburit & Bukber', partner: 'BAZNAS (Badan Amil Zakat Nasional)', img: 'baznas', desc: 'Program Ramadan bersama BAZNAS: ngabuburit dipadu talk edukasi tentang pentingnya zakat bagi pembangunan komunitas dan bangsa. Sekaligus peluncuran donation drive untuk mengajak member menyumbang kebutuhan pokok selama Ramadan.' },
    { d: '2026-02-21', date: '21 Februari 2026', cat: 'komunitas', title: 'Buka Puasa Bersama All Members', partner: 'Acara tahunan', img: 'bukber', desc: 'Kumpul Ramadan tahunan yang dihadiri sekitar 200 member. Konsep potluck: setiap member membawa dan berbagi makanan, ditemani aktivitas seru yang membuat suasana hangat dan meriah.' },
    { d: '2026-01-31', date: '31 Januari 2026', cat: 'rolling', title: 'Nusantara Mengaspal', partner: 'BKT Runners · PEV Squad · TMII', img: 'mengaspal', desc: 'Event spesial hasil inisiasi TSB bersama BKT Runners dan PEV Squad dengan tema Rolling, Running, and Riding. Energi positif yang mempertemukan berbagai komunitas lewat gerak dan semangat bersama, didukung TMII sebagai venue.' },
    { d: '2025-12-17', date: '17 Desember 2025', cat: 'brand', title: 'CFD Ceria Bareng Aquaproof', partner: 'Aquaproof', img: 'aqua', desc: 'Rolling session di Car Free Day sambil menjalankan kampanye produk Aquaproof. Seru sekaligus edukatif: belajar mengenalkan dan mempromosikan produk lewat pendekatan soft selling yang menarik dan autentik.' },
    { d: '2025-12-06', date: '6 Desember 2025', cat: 'belajar', title: 'Sharing Session di Nutrihub', partner: 'Nutrifood · Rama Sukarta (The New L-Men of the Year)', img: 'nutri', desc: 'Sesi berbagi tentang gaya hidup sehat yang dibawakan Rama Sukarta, pemenang The New L-Men of the Year. Memberi wawasan segar dan mendorong member menerapkan kebiasaan yang lebih sehat dan seimbang.' },
    { d: '2025-11-30', date: '30 November 2025', cat: 'belajar', title: 'Doss Vaganza', partner: 'DOSS · Thomas Nawilis (Brand Ambassador)', img: 'doss', desc: 'Kolaborasi di rangkaian Doss Vaganza bertajuk "Rolling Asik, Konten Estetik" bersama Thomas Nawilis. Tujuannya membekali member dengan wawasan dan pengetahuan praktis untuk meningkatkan kualitas konten mereka.' },
    { d: '2025-11-15', date: '15 November 2025', cat: 'rolling', title: 'Rolling Nusantara Vol.3', partner: 'Asar Humanity', img: 'vol3', desc: 'Edisi ketiga Rolling Nusantara menyambut member terbaru Batch 3, sehingga partisipasi dan antusiasme makin besar. Tim Asar Humanity ikut bergabung, menambah kolaborasi dan energi yang bermakna.' },
    { d: '2025-11-01', date: '1 November 2025', cat: 'komunitas', title: 'Costume Parade', partner: 'ITC Cempaka Mas', img: 'costume25', desc: 'Parade kostum di ITC Cempaka Mas dengan tema kreatif: kostum daur ulang, profesi impian masa kecil, dan superhero favorit. Peserta berparade keliling mal sambil membagikan lolipop beserta pesan hangat dari member untuk pengunjung.' },
    { d: '2025-09-28', date: '28 September 2025', cat: 'sosial', title: 'CFD with Penjaga Laut', partner: 'Komunitas Penjaga Laut', img: 'laut', desc: 'Ikut Car Free Day bersama Komunitas Penjaga Laut untuk kampanye Aksi Muda Jaga Iklim. Wujud keterlibatan TSB menyuarakan isu lingkungan dan berperan aktif menghadirkan dampak positif bagi bumi.' },
    { d: '2025-09-06', date: '6 September 2025', cat: 'rolling', title: 'Rolling Nusantara Vol.2', partner: 'Nipis Madu', img: 'vol2', desc: 'Edisi kedua Rolling Nusantara kembali digelar di TMII. Dengan bergabungnya member Batch 2, event tumbuh pesat dan dihadiri sekitar 90 peserta.' },
    { d: '2025-08-16', date: '16 Agustus 2025', cat: 'brand', title: 'Cuan on Wheels', partner: 'Dua perusahaan fintech besar & brand partner', img: 'cuan', desc: 'TSB dipercaya dua perusahaan fintech besar menyelenggarakan event literasi keuangan. Membahas strategi praktis mengelola keuangan pribadi agar hobi tidak mengganggu stabilitas finansial. Dihadiri sekitar 100 peserta.' },
    { d: '2025-06-28', date: '28 Juni 2025', cat: 'rolling', title: 'Rolling Nusantara Vol.1', partner: 'Deorex · Garnier', img: 'vol1', desc: 'Untuk pertama kalinya TSB menggelar rolling session di Taman Mini Indonesia Indah (TMII): merasakan skating di aspal terbuka sambil menjelajah miniatur budaya Indonesia.' }
  ];

  /* ----------------------------------------------------------
     EVENT CAROUSEL + LIGHTBOX
  ---------------------------------------------------------- */
  var evTrack = $('#evTrack'), evScroll = $('#evScroll'), evBar = $('#evBar'), evCount = $('#evCount');
  var current = EVENTS.slice();
  var filter = 'all';

  function renderEvents(animate) {
    current = EVENTS.filter(function (e) { return filter === 'all' || e.cat === filter; });
    evTrack.innerHTML = current.map(function (e, i) {
      return '<article class="ev-card" data-i="' + i + '" tabindex="0" role="button" aria-label="' + e.title + '">' +
        '<img src="assets/img/' + e.img + '.jpg" alt="' + e.title + '" loading="lazy" draggable="false">' +
        '<span class="ev-tag">' + CATS[e.cat] + '</span>' +
        '<span class="ev-open"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span>' +
        '<div class="ev-body"><time>' + e.date + '</time><h3>' + e.title + '</h3><p>' + e.partner + '</p></div></article>';
    }).join('');
    evCount.textContent = current.length;
    evScroll.scrollLeft = 0;
    updateEvBar();
    if (animate && motion) {
      gsap.fromTo($$('.ev-card', evTrack), { opacity: 0, y: 50, scale: .96 }, { opacity: 1, y: 0, scale: 1, duration: .9, ease: 'expo.out', stagger: .05 });
    }
  }

  function updateEvBar() {
    var max = evScroll.scrollWidth - evScroll.clientWidth;
    var r = max > 0 ? evScroll.scrollLeft / max : 1;
    evBar.style.transform = 'scaleX(' + clamp(0.06 + r * 0.94, 0, 1) + ')';
  }
  evScroll.addEventListener('scroll', updateEvBar, { passive: true });

  $('#chips').addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    $$('.chip').forEach(function (c) { c.classList.toggle('on', c === b); });
    filter = b.dataset.f;
    renderEvents(true);
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });

  function step(dir) {
    var card = $('.ev-card', evTrack); if (!card) return;
    evScroll.scrollBy({ left: dir * (card.offsetWidth + 20) * 1.6, behavior: 'smooth' });
  }
  $('#evPrev').addEventListener('click', function () { step(-1); });
  $('#evNext').addEventListener('click', function () { step(1); });

  // drag with inertia (mouse only; touch uses native scrolling)
  (function () {
    var down = false, sx = 0, sl = 0, moved = 0, lastX = 0, vx = 0, raf = null;
    evScroll.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = 0; sx = e.clientX; lastX = e.clientX; sl = evScroll.scrollLeft; vx = 0;
      cancelAnimationFrame(raf); evScroll.classList.add('grabbing');
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx));
      vx = e.clientX - lastX; lastX = e.clientX;
      evScroll.scrollLeft = sl - dx;
    });
    window.addEventListener('pointerup', function () {
      if (!down) return; down = false; evScroll.classList.remove('grabbing');
      (function glide() {
        if (Math.abs(vx) < .5) return;
        evScroll.scrollLeft -= vx; vx *= .94; raf = requestAnimationFrame(glide);
      })();
    });
    evScroll.addEventListener('click', function (e) {
      var card = e.target.closest('.ev-card'); if (!card) return;
      if (moved > 6) { moved = 0; return; }
      openLb(+card.dataset.i);
    });
    evScroll.addEventListener('keydown', function (e) {
      var card = e.target.closest('.ev-card');
      if (card && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openLb(+card.dataset.i); }
    });
  })();

  // lightbox
  var lb = $('#lb'), lbIdx = 0;
  function fillLb() {
    var e = current[lbIdx]; if (!e) return;
    $('#lbImg').src = 'assets/img/' + e.img + '.jpg';
    $('#lbImg').alt = e.title;
    $('#lbCat').textContent = CATS[e.cat];
    $('#lbDate').textContent = e.date;
    $('#lbTitle').textContent = e.title;
    $('#lbPartner').textContent = e.partner;
    $('#lbDesc').textContent = e.desc;
    if (motion) gsap.fromTo('#lbImg', { scale: 1.12, opacity: .3 }, { scale: 1, opacity: 1, duration: .9, ease: 'expo.out' });
  }
  function openLb(i) {
    lbIdx = i; fillLb();
    lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
    if (lenis) lenis.stop(); else document.body.style.overflow = 'hidden';
    $('#lbX').focus({ preventScroll: true });
  }
  function closeLb() {
    lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true');
    if (lenis) lenis.start(); else document.body.style.overflow = '';
  }
  function lbStep(d) { lbIdx = (lbIdx + d + current.length) % current.length; fillLb(); }
  $('#lbX').addEventListener('click', closeLb);
  $('#lbBack').addEventListener('click', closeLb);
  $('#lbPrev').addEventListener('click', function () { lbStep(-1); });
  $('#lbNext').addEventListener('click', function () { lbStep(1); });
  window.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') lbStep(-1);
    if (e.key === 'ArrowRight') lbStep(1);
  });

  renderEvents(false);

  /* ----------------------------------------------------------
     LOCATION ACCORDION
  ---------------------------------------------------------- */
  (function () {
    var items = $$('.acc-item');
    function activate(it) { items.forEach(function (x) { x.classList.toggle('on', x === it); }); }
    items.forEach(function (it) {
      it.addEventListener('click', function () { activate(it); });
      if (fine) it.addEventListener('mouseenter', function () { if (matchMedia('(min-width:901px)').matches) activate(it); });
    });
  })();

  /* ----------------------------------------------------------
     NEXT SESSION COUNTDOWN (Asia/Jakarta, UTC+7)
  ---------------------------------------------------------- */
  (function () {
    var SESS = [
      { d: 2, h: 19, m: 0, dur: 150, name: 'Regular Practice', where: 'Taman Menteng' },
      { d: 3, h: 19, m: 30, dur: 120, name: 'Rolling Out', where: 'Keliling kota Jakarta' },
      { d: 5, h: 19, m: 0, dur: 150, name: 'Regular Practice', where: 'Taman Menteng' }
    ];
    var nameEl = $('#nsName'), whereEl = $('#nsWhere'), timeEl = $('#nsTime');
    if (!nameEl) return;
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };

    function tick() {
      var now = new Date(Date.now() + 7 * 3600 * 1000); // shifted: read with getUTC*
      var nowMs = now.getTime();
      var best = null, live = null;
      for (var off = -1; off <= 7; off++) {
        SESS.forEach(function (s) {
          var base = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + off, s.h, s.m));
          if (base.getUTCDay() !== s.d) return;
          var diff = base.getTime() - nowMs;
          if (diff <= 0 && diff >= -s.dur * 60000) live = s;
          else if (diff > 0 && (!best || diff < best.diff)) best = { s: s, diff: diff };
        });
      }
      if (live) {
        nameEl.textContent = live.name; whereEl.textContent = live.where;
        timeEl.innerHTML = '<b style="min-width:0;color:#2fe07a">Sedang berlangsung!</b>';
      } else if (best) {
        nameEl.textContent = best.s.name; whereEl.textContent = best.s.where;
        var t = Math.floor(best.diff / 1000);
        var h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), sec = t % 60;
        timeEl.innerHTML = '<b>' + pad(h) + '</b><small>jam</small><b>' + pad(m) + '</b><small>mnt</small><b>' + pad(sec) + '</b><small>dtk</small>';
      }
      var today = now.getUTCDay();
      $$('#week > div').forEach(function (d) { d.classList.toggle('today', +d.dataset.d === today); });
    }
    tick(); setInterval(tick, 1000);
  })();

  /* ----------------------------------------------------------
     TILT CARDS
  ---------------------------------------------------------- */
  if (fine && !reduce) {
    $$('.tilt').forEach(function (c) {
      c.addEventListener('mousemove', function (e) {
        var r = c.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        c.style.setProperty('--ry', ((px - .5) * 10).toFixed(2) + 'deg');
        c.style.setProperty('--rx', ((.5 - py) * 10).toFixed(2) + 'deg');
        c.style.setProperty('--gx', (px * 100) + '%');
        c.style.setProperty('--gy', (py * 100) + '%');
      });
      c.addEventListener('mouseleave', function () { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
    });
  }

  /* ----------------------------------------------------------
     CUSTOM CURSOR
  ---------------------------------------------------------- */
  (function () {
    if (!fine) return;
    var ring = $('#cursor'), dot = $('#cursorDot'), label = $('#cursorLabel');
    var mx = 0, my = 0, rx = 0, ry = 0, shown = false;
    window.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      if (!shown) { shown = true; rx = mx; ry = my; document.body.classList.add('has-cursor'); }
      dot.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)';
    });
    (function loop() {
      rx += (mx - rx) * .16; ry += (my - ry) * .16;
      ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
      requestAnimationFrame(loop);
    })();
    var LABELS = { drag: 'Drag', view: 'Lihat' };
    document.addEventListener('mouseover', function (e) {
      var t = e.target.closest('[data-cursor]');
      ring.classList.remove('big', 'link');
      if (t && LABELS[t.dataset.cursor]) { ring.classList.add('big'); label.textContent = LABELS[t.dataset.cursor]; }
      else if (e.target.closest('a,button,.acc-item,.ev-card')) { ring.classList.add('link'); }
    });
    document.addEventListener('mouseleave', function () { ring.style.opacity = 0; dot.style.opacity = 0; });
    document.addEventListener('mouseenter', function () { ring.style.opacity = ''; dot.style.opacity = ''; });
  })();

  /* ----------------------------------------------------------
     MAGNETIC BUTTONS
  ---------------------------------------------------------- */
  if (fine && motion) {
    $$('.magnetic').forEach(function (b) {
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        var x = (e.clientX - (r.left + r.width / 2)) * .28, y = (e.clientY - (r.top + r.height / 2)) * .4;
        gsap.to(b, { x: x, y: y, duration: .4, ease: 'power3.out' });
      });
      b.addEventListener('mouseleave', function () { gsap.to(b, { x: 0, y: 0, duration: .9, ease: 'elastic.out(1,.4)' }); });
    });
  }

  /* ----------------------------------------------------------
     MOBILE MENU + ANCHORS
  ---------------------------------------------------------- */
  var burger = $('#burger'), menu = $('#menu');
  function setMenu(open) {
    burger.classList.toggle('open', open); menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    if (lenis) { open ? lenis.stop() : lenis.start(); } else { document.body.style.overflow = open ? 'hidden' : ''; }
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });

  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href'); if (id.length < 2) return;
      var t = $(id); if (!t) return;
      e.preventDefault();
      if (menu.classList.contains('open')) setMenu(false);
      if (lenis) lenis.scrollTo(t, { duration: 1.6, easing: function (x) { return 1 - Math.pow(1 - x, 4); } });
      else t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  /* ----------------------------------------------------------
     NAV (hide on scroll down, solid after hero) + PROGRESS
  ---------------------------------------------------------- */
  var nav = $('#nav'), progress = $('#progress'), lastY = 0;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    nav.classList.toggle('solid', y > 60);
    if (!menu.classList.contains('open')) nav.classList.toggle('hide', y > lastY && y > 500);
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ----------------------------------------------------------
     FALLBACK WITHOUT MOTION: set final states and stop here
  ---------------------------------------------------------- */
  function setFinalStates() {
    $$('[data-count]').forEach(function (el) {
      var v = parseFloat(el.dataset.count), dec = +(el.dataset.decimals || 0);
      el.textContent = v.toFixed(dec) + (el.dataset.suffix || '');
    });
    $$('.bar-row').forEach(function (r) {
      var app = r.querySelector('.app'), acc = r.querySelector('.acc');
      if (app) app.style.width = (+r.dataset.app / 243 * 100) + '%';
      if (acc) acc.style.width = (+r.dataset.acc / 243 * 100) + '%';
    });
    $('#tlFill').style.transform = 'scaleY(1)';
    $('#hBar').style.transform = 'scaleX(1)';
  }

  var pre = $('#preloader');

  if (!motion) {
    if (pre) pre.remove();
    setFinalStates();
    window.addEventListener('load', function () { /* nothing to refresh */ });
    return;
  }

  /* ==========================================================
     FROM HERE: full motion experience
  ========================================================== */

  // smooth scroll
  if (typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ lerp: .085, wheelMultiplier: .95 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  // hero: split text into characters
  $$('[data-split]').forEach(function (el) {
    var txt = el.textContent; el.textContent = '';
    txt.split('').forEach(function (ch) {
      var s = document.createElement('span');
      s.className = 'ch'; s.textContent = ch === ' ' ? '\u00A0' : ch; el.appendChild(s);
    });
  });
  var chars = $$('.hero-title .ch');
  gsap.set(chars, { yPercent: 125, rotate: 9 });
  gsap.set(['.hero-eyebrow', '.hero-sub', '.hero-cta .btn', '.hero-foot', '.hero-badge'], { opacity: 0 });
  gsap.set('.hero-badge', { scale: .3, rotate: -90 });
  gsap.set('.hero-slash', { yPercent: 100 });
  gsap.set('.nav > *', { yPercent: -140, opacity: 0 });
  gsap.set('.hero-bg img', { scale: 1.4 });

  function heroIntro() {
    var tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.to('.hero-bg img', { scale: 1.12, duration: 2.8 }, 0)
      .to('.hero-slash', { yPercent: 0, duration: 1.4 }, 0.1)
      .to('.hero-eyebrow', { opacity: 1, y: 0, duration: 1 }, 0.2)
      .to(chars, { yPercent: 0, rotate: 0, duration: 1.3, stagger: .035 }, 0.25)
      .to('.hero-sub', { opacity: 1, duration: 1 }, 0.8)
      .to('.hero-cta .btn', { opacity: 1, duration: 1, stagger: .12 }, 0.9)
      .to('.hero-badge', { opacity: 1, scale: 1, rotate: 0, duration: 1.6, ease: 'elastic.out(1,.6)' }, 0.9)
      .to('.hero-foot', { opacity: 1, duration: 1 }, 1.1)
      .to('.nav > *', { yPercent: 0, opacity: 1, duration: 1.1, stagger: .08 }, 0.8);
  }

  // preloader
  (function runPreloader() {
    if (!pre) { heroIntro(); return; }
    var st = { v: 0 }, num = $('#preNum'), bar = $('#preBar');
    var loaded = document.readyState === 'complete';
    window.addEventListener('load', function () { loaded = true; });
    var render = function () { num.textContent = Math.round(st.v); bar.style.transform = 'scaleX(' + st.v / 100 + ')'; };
    gsap.to(st, {
      v: 88, duration: 1.2, ease: 'power2.out', onUpdate: render,
      onComplete: function () {
        var t0 = Date.now();
        (function wait() {
          if (loaded || Date.now() - t0 > 3500) {
            gsap.to(st, {
              v: 100, duration: .5, ease: 'power2.inOut', onUpdate: render,
              onComplete: function () {
                var tl = gsap.timeline();
                tl.to('.pre-inner', { opacity: 0, y: -30, duration: .5, ease: 'power2.in' })
                  .to(pre, { yPercent: -100, duration: 1, ease: 'expo.inOut', onStart: heroIntro }, '-=.1')
                  .add(function () { pre.remove(); ScrollTrigger.refresh(); });
              }
            });
          } else setTimeout(wait, 80);
        })();
      }
    });
  })();

  // marquees (react to scroll velocity)
  (function () {
    var tracks = $$('.m-track').map(function (el) {
      return { el: el, pos: 0, base: parseFloat(el.dataset.speed) || 1, w: el.firstElementChild.offsetWidth, vis: true };
    });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) { tracks.forEach(function (t) { if (t.el === en.target) t.vis = en.isIntersecting; }); });
      });
      tracks.forEach(function (t) { io.observe(t.el); });
    }
    window.addEventListener('resize', function () { tracks.forEach(function (t) { t.w = t.el.firstElementChild.offsetWidth; }); });
    window.addEventListener('load', function () { tracks.forEach(function (t) { t.w = t.el.firstElementChild.offsetWidth; }); });
    var skewEl = $('.marquee-skew'), vel = 0, skew = 0, prevY = window.scrollY;
    gsap.ticker.add(function (time, dtMs) {
      var dt = Math.min(dtMs, 50) / 1000;
      var y = window.scrollY, raw = dt ? (y - prevY) / dt : 0; prevY = y;
      vel += (raw - vel) * .12;
      tracks.forEach(function (t) {
        if (!t.vis) return;
        var dir = t.base >= 0 ? 1 : -1;
        var shift = (dir * Math.abs(t.base) * 90 + vel * .22 * dir) * dt;
        t.pos -= shift;
        if (t.pos <= -t.w) t.pos += t.w;
        if (t.pos > 0) t.pos -= t.w;
        t.el.style.transform = 'translate3d(' + t.pos + 'px,0,0)';
      });
      var target = clamp(-vel * .012, -7, 7);
      skew += (target - skew) * .12;
      if (skewEl) skewEl.style.transform = 'skewX(' + skew.toFixed(2) + 'deg)';
    });
  })();

  /* ---------- scroll animations (created in DOM order) ---------- */

  // hero parallax
  gsap.to('.hero-bg', { yPercent: 16, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-title', { yPercent: -14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-badge', { yPercent: 60, rotate: 40, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // headings (all except hero)
  $$('.mega').forEach(function (h) {
    var lines = $$('.hl-in', h);
    gsap.from(lines, { yPercent: 118, duration: 1.3, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
  });
  $$('.eyebrow').forEach(function (e) {
    if (e.closest('.hero')) return;
    gsap.from(e, { opacity: 0, x: -30, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: e, start: 'top 92%', once: true } });
  });

  // about: scrub text
  (function () {
    var el = $('#scrub'); if (!el) return;
    var words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(function (w) { return '<span class="w">' + w + '</span>'; }).join(' ');
    gsap.fromTo($$('.w', el), { opacity: .14 }, {
      opacity: 1, ease: 'none', stagger: .12,
      scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 50%', scrub: true }
    });
  })();

  // about images: clip reveal + parallax
  $$('.reveal-img').forEach(function (box) {
    var img = $('img', box);
    gsap.fromTo(box, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.out', scrollTrigger: { trigger: box, start: 'top 90%', once: true } });
    gsap.from(img, { scale: 1.35, duration: 2, ease: 'expo.out', scrollTrigger: { trigger: box, start: 'top 90%', once: true } });
    var sp = clamp(parseFloat(img.dataset.speed || .12) * 100, 6, 15);
    gsap.fromTo(img, { yPercent: 0 }, { yPercent: -sp, ease: 'none', scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  gsap.from('.about-text > *', { opacity: 0, y: 50, duration: 1.2, ease: 'expo.out', stagger: .14, scrollTrigger: { trigger: '.about-text', start: 'top 85%', once: true } });
  gsap.from('.sticker', { scale: 0, rotate: -120, duration: 1.4, ease: 'elastic.out(1,.5)', scrollTrigger: { trigger: '.about-media', start: 'top 70%', once: true } });

  // stats: counters
  gsap.from('.stat', { y: 70, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .09, scrollTrigger: { trigger: '.stat-grid', start: 'top 85%', once: true } });
  $$('[data-count]').forEach(function (el) {
    var end = parseFloat(el.dataset.count), dec = +(el.dataset.decimals || 0), suf = el.dataset.suffix || '', o = { v: 0 };
    ScrollTrigger.create({
      trigger: el, start: 'top 90%', once: true,
      onEnter: function () {
        gsap.to(o, { v: end, duration: 2.4, ease: 'power3.out', onUpdate: function () { el.textContent = o.v.toFixed(dec) + suf; } });
      }
    });
  });

  // values: horizontal pinned scroll (desktop), vertical on mobile
  (function () {
    var mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', function () {
      var track = $('#hTrack'), wrap = $('#hWrap'), bar = $('#hBar');
      var dist = function () { return Math.max(0, track.scrollWidth - (window.innerWidth - track.offsetLeft)); };
      var tween = gsap.to(track, {
        x: function () { return -dist(); }, ease: 'none',
        scrollTrigger: {
          trigger: wrap, pin: true, start: 'top top', end: function () { return '+=' + dist(); },
          scrub: .8, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: function (s) { bar.style.transform = 'scaleX(' + s.progress + ')'; }
        }
      });
      $$('.v-card').forEach(function (card) {
        var img = $('img', card);
        gsap.set(img, { scale: 1.22 });
        gsap.fromTo(img, { xPercent: -7 }, {
          xPercent: 7, ease: 'none',
          scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true }
        });
        gsap.from(card, {
          opacity: .25, scale: .92, ease: 'none',
          scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 105%', end: 'left 60%', scrub: true }
        });
      });
    });
    mm.add('(max-width: 900px)', function () {
      $$('.v-card').forEach(function (card) {
        gsap.from(card, { y: 80, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: card, start: 'top 88%', once: true } });
      });
      $('#hBar').style.transform = 'scaleX(1)';
    });
  })();

  // vision / mission
  gsap.from('.vm-card', { y: 90, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .15, scrollTrigger: { trigger: '.vm-grid', start: 'top 82%', once: true } });
  gsap.from('.vm-list li', { x: 50, opacity: 0, duration: 1, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.vm-list', start: 'top 85%', once: true } });

  // activities
  gsap.from('.next-session', { y: 50, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.next-session', start: 'top 90%', once: true } });
  gsap.from('#week > div', { y: 40, opacity: 0, duration: .9, ease: 'expo.out', stagger: .07, scrollTrigger: { trigger: '#week', start: 'top 90%', once: true } });
  gsap.from('.a-card', { y: 120, opacity: 0, rotateX: -12, duration: 1.3, ease: 'expo.out', stagger: .15, scrollTrigger: { trigger: '.cards3', start: 'top 85%', once: true } });

  // journey: bars + timeline
  (function () {
    var rows = $$('.bar-row'), maxV = 243;
    ScrollTrigger.create({
      trigger: '#chart', start: 'top 85%', once: true,
      onEnter: function () {
        rows.forEach(function (r, i) {
          var app = $('.app', r), acc = $('.acc', r);
          if (app) gsap.to(app, { width: (+r.dataset.app / maxV * 100) + '%', duration: 1.6, ease: 'expo.out', delay: i * .12 });
          if (acc) gsap.to(acc, { width: (+r.dataset.acc / maxV * 100) + '%', duration: 1.6, ease: 'expo.out', delay: i * .12 + .1 });
        });
      }
    });
    var tl = $('#tl'), fill = $('#tlFill'), wheel = $('#tlWheel');
    ScrollTrigger.create({
      trigger: tl, start: 'top 60%', end: 'bottom 60%', scrub: true,
      onUpdate: function (s) {
        fill.style.transform = 'scaleY(' + s.progress + ')';
        var h = tl.offsetHeight - 48;
        gsap.set(wheel, { y: s.progress * h, rotation: s.progress * 1440 });
      }
    });
    $$('.tl-item').forEach(function (it) {
      gsap.from(it, { x: 70, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: it, start: 'top 85%', once: true } });
    });
  })();

  // events
  gsap.from('.ev-bar', { y: 40, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.ev-bar', start: 'top 90%', once: true } });
  gsap.from('.ev-card', { y: 90, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .07, scrollTrigger: { trigger: '#evScroll', start: 'top 88%', once: true } });

  // spots
  gsap.from('.acc-item', { y: 100, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '#acc', start: 'top 85%', once: true } });

  // media
  gsap.from('.on-air', { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.on-air', start: 'top 90%', once: true } });
  $$('.press').forEach(function (p) {
    gsap.from(p, { y: 50, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: p, start: 'top 92%', once: true } });
  });

  // join: giant background text drifts
  gsap.fromTo('.join-bg span', { xPercent: -8 }, { xPercent: 8, ease: 'none', scrollTrigger: { trigger: '.join', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.join-cta .btn', { y: 50, opacity: 0, duration: 1, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.join-cta', start: 'top 92%', once: true } });
  gsap.from('.f-grid > *', { y: 50, opacity: 0, duration: 1, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.footer', start: 'top 85%', once: true } });

  // refresh once everything (fonts, images) settled
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  window.addEventListener('load', function () { setTimeout(function () { ScrollTrigger.refresh(); }, 300); });
})();
