(function () {
  'use strict';
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- Translations (English lives in the HTML) ---------- */
  var TR = {
    'skip': 'İçeriğe geç',
    'nav.about': 'Hakkımda', 'nav.work': 'Projeler', 'nav.exp': 'Deneyim', 'nav.skills': 'Yetenekler', 'nav.contact': 'İletişim',
    'hero.status': 'Basit kurallardan dünyalar kuruyorum',
    'hero.hi': 'Merhaba, ben',
    'hero.role': 'Yapay zekâ ajanlarını ve ajan tabanlı simülasyonları keşfeden yazılımcı.',
    'hero.bio': 'Doğu Akdeniz Üniversitesi’nde bilişim teknolojileri 4. sınıf öğrencisiyim. Şu an VeriTeknik’te stajyerim ve açık kaynak MCP platformu pluggedin.ai için bir düzeltme öneriyorum.',
    'cta.work': 'Projelerime bak', 'cta.resume': 'Özgeçmişi indir',
    'stat.rpg': 'kurucu ortağı olduğum EMU RPG Kulübü’nde üye',
    'stat.spons': 'kulüp için sağlanan sponsorluk',
    'stat.mentor': 'yıllık gönüllü mentorluk',
    'about.label': 'Hakkımda',
    'about.title': 'Karmaşık sistemlerin nasıl ortaya çıktığını merak ediyorum',
    'about.p1': 'Yazılım geliştiriciyim ve Doğu Akdeniz Üniversitesi’nde bilişim teknolojileri 4. sınıf öğrencisiyim. Basit kuralların şaşırtıcı davranışlar doğurduğu projeleri severim: ajan simülasyonları, geliştirici araçları ve bunları ayakta tutan altyapı.',
    'about.p2': 'VeriTeknik’te altyapı izleme ve müşteri taleplerine destek veriyorum; açık kaynak MCP sunucu platformu pluggedin.ai’ye bir pull request açtım. İş dışında lise öğrencilerine TÜBİTAK araştırmaları için mentorluk yapıyorum ve Erasmus+ ile Portekiz’de bulundum.',
    'about.photo': 'Mesai dışı, kafamda Bulbasaur’la.',
    'work.label': 'Seçili işler', 'work.title': 'Geliştirdiklerim',
    'civ.tab1': 'Harita', 'civ.tab2': '99. yıl', 'civ.tab3': 'Tarih kitabı', 'civ.tab4': 'Krallıklar',
    'civ.badge': 'Öne çıkan proje',
    'civ.desc': 'Her vatandaş; Big Five kişiliği, ihtiyaçları, anıları ve ilişkileri olan bağımsız bir ajan. Krallıklar, savaşlar, hanedanlar ve isyanlar bu etkileşimlerden doğuyor; her çalıştırma farklı bir tarih yazıyor.',
    'civ.b1': 'Tohumlu ve deterministik: aynı seed aynı tarihi yeniden oynatır',
    'civ.b2': 'Framework kullanmadan, saf JavaScript ve HTML5 Canvas ile yazıldı',
    'civ.b3': 'Dört krallıkta 1.100\u2019e kadar insan; her birinin kişiliği, ailesi ve anıları var',
    'civ.case': 'Vaka çalışmasını oku', 'civ.demo': 'Canlı demo', 'civ.src': 'Kaynak kod',
    'ops.tab1': 'Yeniden oynatma', 'ops.tab2': 'Değerlendirme',
    'ops.desc': 'Bir ajan Prometheus Alertmanager uyarılarını okur, dört araçla günlükleri, metrikleri, değişiklikleri ve runbook\u2019ları inceler, ilişkili uyarıları gruplar ve grup başına doğrulanmış bir ticket açar. Skoru kural tabanlı bir temel çizgiye karşı ölçtüm.',
    'ops.b1': 'Bekletilmiş 15 olayda neden doğruluğu %94,1; kural tabanlı temel çizgi %41,2',
    'ops.b2': 'Python, Pydantic ve OpenAI uyumlu istemci; demo yalnızca kayıtlı çalıştırmaları oynatır, anahtar ve sunucu yok',
    'ops.b3': 'Olaylar üretilmiş veridir; zayıf nokta önem derecesi (%49,0)',
    'ops.case': 'Vaka çalışmasını oku',
    'other.title': 'Katkılar ve küçük işler',
    'other.pi': 'Pull request #196 (açık, inceleme bekliyor): SDK’nın beklediği anahtarla fetch aktarılır, böylece Streamable HTTP oturum yakalama çalışır. Issue #172’de bildirildi.',
    'other.bh': 'Zafiyet tespitini ve CI/CD entegrasyonunu otomatikleştiren otonom bug bounty ajanı.',
    'other.cb': 'Minimax ve alfa-beta budama kullanan, satranç motoru. Hamleleri vurgulayan ve ses çalan bir arayüzü var.',
    'other.ap': 'Lisede TÜBİTAK mentorluğunda geliştirilen, dairesel tarım sistemleri üzerine Teknofest araştırma projesi.',
    'other.more.t': 'Yenileri yolda',
    'other.more.p': 'Yeni projeleri yaptıkça ekliyorum. GitHub’dan takip edebilirsin.',
    'exp.label': 'Deneyim', 'exp.title': 'Çalıştığım yerler',
    'exp.vt.date': 'Tem 2026 — Günümüz', 'exp.vt.title': 'Destek ve Altyapı Stajyeri',
    'exp.vt.desc': 'Altyapı izleme, müşteri desteği ve talep çözümü. Açık kaynak MCP sunucu platformu pluggedin-app’e PR #196’yı açtım.',
    'exp.mt.date': 'Eyl 2021 — Günümüz', 'exp.mt.title': 'Gönüllü Mentor',
    'exp.mt.org': 'Halit Özpirinç Anadolu Lisesi, İzmir',
    'exp.mt.desc': 'TÜBİTAK bilim araştırması mentorluğu. Teknofest’e sunulan dairesel tarım projesi Apollo 6’ya liderlik ettim.',
    'exp.also': 'Ayrıca',
    'exp.rpg': 'EMU RPG Kulübü’nü kurucu ortak olarak kurdum; kulüp 300 üyeye ulaştı ve iki sponsorluk sağlandı (2023–2025).',
    'ada.date2': 'Kas 2023 — May 2024', 'ada.role': 'Kurucu',
    'ada.link': 'Project Catalyst’te gör',
    'ada.tl': 'Türkiye için Cardano destekli bir blokzincir eğitim girişimi kurdum: podcast, YouTube içerikleri ve topluluk buluşmaları.',
    'skills.label': 'Yetenekler', 'skills.title': 'Kullandığım teknolojiler',
    'skills.g1': 'Diller', 'skills.g3': 'Yapay zekâ ve araçlar',
    'edu.title': 'Eğitim', 'edu.emu': 'Bilişim Teknolojileri, 4. sınıf', 'edu.erasmus': 'Portekiz’de Erasmus+ değişim programı',
    'edu.lang': 'Türkçe · İngilizce · Japonca (başlangıç)',
    'cert.title': 'Kurslar',
    'cert.aws': '8 AWS eğitim kursu tamamlandı (sertifika değil): makine öğrenmesi (6), üretken YZ (2)',
    'cert.awsd': 'SageMaker, ML terminolojisi ve proje planlama dahil · Temmuz 2025',
    'cert.udemy': 'Python: Sıfırdan İleri Seviye (40+ saat), Udemy · Şubat 2023',
    'contact.label': 'İletişim', 'contact.title': 'Konuşalım',
    'contact.lead': 'İlginç iş birliklerine ve yapay zekâ ajanları ve ajan tabanlı simülasyon üzerine sohbetlere açığım. Bana ulaşmanın en hızlı yolu e-posta.',
    'contact.copy': 'E-postayı kopyala',
    'form.name': 'Ad', 'form.email': 'E-posta', 'form.msg': 'Mesaj', 'form.send': 'Mesajı gönder',
    'footer.copy': '© 2026 Kaya Acarbay · HTML, CSS ve JavaScript ile elle yazıldı'
  };
  var UI = {
    en: { copied: 'Copied', copy: 'Copy email', sending: 'Sending…', ok: 'Thanks! Your message was sent.', err: 'Something went wrong. Please email me directly.',
          toLight: 'Switch to light theme', toDark: 'Switch to dark theme', menu: 'Menu', langLabel: 'Language', shots: 'Screenshots',
          title: 'Kaya Acarbay — Software Developer (AI agents & agent-based simulation)',
          desc: 'Kaya Acarbay is a 4th-year IT student and software developer exploring AI agents and agent-based simulation. Intern at VeriTeknik. Open to internships.' },
    tr: { copied: 'Kopyalandı', copy: 'E-postayı kopyala', sending: 'Gönderiliyor…', ok: 'Teşekkürler! Mesajın gönderildi.', err: 'Bir şeyler ters gitti. Lütfen doğrudan e-posta gönder.',
          toLight: 'Açık temaya geç', toDark: 'Koyu temaya geç', menu: 'Menü', langLabel: 'Dil', shots: 'Ekran görüntüleri',
          title: 'Kaya Acarbay — Yazılım Geliştirici (YZ ajanları ve ajan tabanlı simülasyon)',
          desc: 'Kaya Acarbay, yapay zekâ ajanlarını ve ajan tabanlı simülasyonları keşfeden, bilişim teknolojileri 4. sınıf öğrencisi bir yazılımcı. VeriTeknik stajyeri.' }
  };
  var ALT = {
    'assets/img/civ-overview.webp': { en: "The simulation map in year 7: kingdoms, pixel citizens and a ruler's profile panel", tr: 'Simülasyon haritası, 7. yıl: krallıklar, pixel vatandaşlar ve bir hükümdarın profil paneli' },
    'assets/img/civ-late-game.webp': { en: 'The simulation in year 99: kingdoms at war, new dynasties and a rebellion in the event feed', tr: 'Simülasyon, 99. yıl: savaşan krallıklar, yeni hanedanlar ve olay akışında bir isyan' },
    'assets/img/civ-chronicle.webp': { en: 'The Book of History: population chart of the kingdoms over a century and a list of turning points', tr: 'Tarih Kitabı: krallıkların yüzyıl boyunca nüfus grafiği ve dönüm noktaları listesi' },
    'assets/img/ops-demo.webp': { en: 'Demo page for incident test-01: raw alerts, the answer-key group and replay controls', tr: 'test-01 olayının demo sayfası: ham uyarılar, cevap anahtarı grubu ve oynatma düğmeleri' },
    'assets/img/ops-eval.webp': { en: 'Evaluation page: held-out cause accuracy 94.1% for the agent against 41.2% for the rule baseline', tr: 'Değerlendirme sayfası: bekletilmiş olaylarda neden doğruluğu ajanda %94,1, kural tabanlı temel çizgide %41,2' },
    'assets/img/civ-kingdoms.webp': { en: 'Kingdom ranking panel with population, cities and alliances', tr: 'Nüfus, şehir ve ittifakları gösteren krallık sıralama paneli' }
  };
  var EN = {};
  $$('[data-i18n]').forEach(function (el) { EN[el.dataset.i18n] = el.textContent; });
  var lang = root.lang === 'tr' ? 'tr' : 'en';

  function setLang(l, persist) {
    lang = l === 'tr' ? 'tr' : 'en';
    root.lang = lang;
    if (persist) store.set('lang', lang);
    $$('[data-i18n]').forEach(function (el) {
      var k = el.dataset.i18n;
      el.textContent = lang === 'tr' && TR[k] ? TR[k] : EN[k];
    });
    $$('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    var u = UI[lang];
    var rl = $('#resume-link'); if (rl) rl.setAttribute('href', lang === 'tr' ? 'assets/Kaya-Acarbay-Ozgecmis.pdf' : 'assets/Kaya-Acarbay-Resume.pdf');
    document.title = u.title;
    $('meta[name="description"]').setAttribute('content', u.desc);
    $('.lang').setAttribute('aria-label', u.langLabel);
    $('#menu-btn').setAttribute('aria-label', u.menu);
    $$('.tabs').forEach(function (t) { t.setAttribute('aria-label', u.shots); });
    $$('.frame img').forEach(function (im) { var a = ALT[im.getAttribute('src')]; if (a) im.alt = a[lang]; });
    $$('.tabs button').forEach(function (b) { b.dataset.alt = ALT[b.dataset.shot][lang]; });
    $('#copy-mail').textContent = u.copy;
    updateThemeLabel();
  }
  $$('[data-lang]').forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang, true); }); });

  /* ---------- Theme ---------- */
  var themeBtn = $('#theme-btn');
  function updateThemeLabel() {
    themeBtn.setAttribute('aria-label', root.dataset.theme === 'dark' ? UI[lang].toLight : UI[lang].toDark);
    var m = $('meta[name="theme-color"]');
    if (m) m.setAttribute('content', root.dataset.theme === 'dark' ? '#0B0A13' : '#F6F5FB');
  }
  themeBtn.addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    store.set('theme', next);
    updateThemeLabel();
  });

  /* ---------- Mobile menu ---------- */
  var menuBtn = $('#menu-btn'), links = $('#nav-links');
  function closeMenu() { links.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  $$('a', links).forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeMenu(); menuBtn.focus(); } });

  /* ---------- Active section ---------- */
  var navMap = {};
  $$('[data-nav]').forEach(function (a) { navMap[a.dataset.nav] = a; });
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && navMap[en.target.id]) {
          Object.keys(navMap).forEach(function (k) { navMap[k].removeAttribute('aria-current'); });
          navMap[en.target.id].setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(function (s) { spy.observe(s); });

    var rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); rev.unobserve(en.target); } });
    }, { threshold: 0.1 });
    $$('.reveal').forEach(function (el) { rev.observe(el); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Screenshot tabs ---------- */
  $$('.tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      b.parentNode.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
      var img = b.closest('.shots').querySelector('.frame img');
      img.src = b.dataset.shot;
      img.alt = b.dataset.alt;
    });
  });

  /* ---------- Copy email ---------- */
  $('#copy-mail').addEventListener('click', function () {
    var btn = this, addr = 'kaya-acarbay8@hotmail.com';
    function done() {
      btn.textContent = UI[lang].copied;
      $('#copy-live').textContent = UI[lang].copied;
      setTimeout(function () { btn.textContent = UI[lang].copy; $('#copy-live').textContent = ''; }, 2000);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(addr).then(done, function () { location.href = 'mailto:' + addr; });
    else location.href = 'mailto:' + addr;
  });

  /* ---------- Contact form (Netlify, AJAX with normal-submit fallback) ---------- */
  var form = $('#contact-form'), status = $('#form-status');
  form.addEventListener('submit', function (e) {
    if (!window.fetch || location.protocol === 'file:' || /^(localhost|127\.)/.test(location.hostname)) {
      if (location.protocol === 'file:' || /^(localhost|127\.)/.test(location.hostname)) { e.preventDefault(); status.className = 'ok'; status.textContent = UI[lang].ok; form.reset(); }
      return;
    }
    e.preventDefault();
    status.className = ''; status.textContent = UI[lang].sending;
    var body = new URLSearchParams(new FormData(form)).toString();
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body })
      .then(function (r) { if (!r.ok) throw new Error(r.status); status.className = 'ok'; status.textContent = UI[lang].ok; form.reset(); })
      .catch(function () { status.className = 'err'; status.textContent = UI[lang].err; });
  });

  /* ---------- Pixel world strip (see world.js) ---------- */
  (function () {
    var cv = $('#world');
    if (!cv || !cv.getContext || !window.PixelWorld) return;
    var ctx = cv.getContext('2d'), SC = 4, H = 44, world = null, timer = null, vis = true, W = 0;
    var reduce = matchMedia('(prefers-reduced-motion: reduce)');
    function css(v) { return getComputedStyle(document.documentElement).getPropertyValue(v).trim(); }
    function opts() {
      var dark = root.dataset.theme !== 'light';
      return { dark: dark, sky: css('--bg-alt') || '#100F1B', grass: dark ? '#1F6F4A' : '#4FAE78', grassHi: dark ? '#278A5C' : '#63C48C', dirt: dark ? '#2A2842' : '#B9B5D6' };
    }
    function draw() { if (world) world.draw(ctx, opts()); }
    function build() {
      var cw = cv.clientWidth, sc = Math.max(4, Math.min(6, Math.round(cw / 270)));
      var w = Math.max(80, Math.floor(cw / sc));
      if (w === W && sc === SC && world) return;
      SC = sc; W = w; cv.width = W; cv.height = H; cv.style.height = (H * SC) + 'px'; world = new PixelWorld.World(W, H);
      if (reduce.matches) for (var i = 0; i < 760; i++) world.update();
      draw();
    }
    function loop() { world.update(); draw(); }
    function run() { stop(); if (!reduce.matches && vis && !document.hidden) timer = setInterval(loop, 80); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    cv.addEventListener('click', function (e) { var r = cv.getBoundingClientRect(); world.bless((e.clientX - r.left) / r.width * W); draw(); });
    build(); window.addEventListener('resize', build);
    reduce.addEventListener && reduce.addEventListener('change', run);
    document.addEventListener('visibilitychange', run);
    new MutationObserver(draw).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; run(); }).observe(cv);
    run();
  })();

  setLang(lang, false);
})();
