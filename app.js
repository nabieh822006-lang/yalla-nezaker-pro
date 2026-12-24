/* يلا نذاكر — تطبيق المذاكرة (نسخة جديدة) */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var APP = $('app');
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function LS(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function JS(k, d) { try { var v = JSON.parse(LS(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function toast(m) { var t = $('toast'); if (!t) return; t.textContent = m; t.className = 'on'; clearTimeout(toast._t); toast._t = setTimeout(function () { t.className = ''; }, 1900); }
  function soon() { toast('قريبًا — بنشتغل عليها'); }
  function S() { return window.S || []; }
  function clean(h) { return String(h == null ? '' : h).replace(/[\u{1F1E6}-\u{1F1FF}]/gu, '').replace(/^\s+/, ''); }
  function sum(i, j, k) { try { return (window.BSUM || {})[i + '-' + j + '-' + k] || ''; } catch (e) { return ''; } }
  function book(i, j, k) { try { return (window.E || {})[i + '-' + j + '-' + k] || ''; } catch (e) { return ''; } }

  var I = {
    home: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M9.5 20v-6h5v6"/>',
    book: '<path d="M4 5.5h7v14H4zM13 5.5h7v14h-7z"/>',
    people: '<circle cx="9" cy="9" r="3"/><path d="M3 19a6 6 0 0 1 12 0"/><circle cx="17.5" cy="10" r="2.4"/><path d="M15 19a5 5 0 0 1 6.5-4"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
    play: '<path d="M8 5l11 7-11 7z"/>',
    cal: '<rect x="4" y="6" width="16" height="14" rx="3"/><path d="M8 3.5v4M16 3.5v4M4 11h16"/>',
    task: '<path d="M4 6h16M4 12h16M4 18h10"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/>',
    exam: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 10l2 2 4-4M8 16h8"/>',
    list: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    studio: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>',
    course: '<path d="M3 8l9-4 9 4-9 4z"/><path d="M7 10v5c0 1.5 2.2 3 5 3s5-1.5 5-3v-5"/>',
    repeat: '<path d="M4 9a5 5 0 0 1 5-5h7l-3-3M20 15a5 5 0 0 1-5 5H8l3 3"/>',
    lab: '<path d="M9 3h6v5l5 9a2 2 0 0 1-1.8 3H5.8A2 2 0 0 1 4 17l5-9z"/>',
    game: '<rect x="3" y="8" width="18" height="10" rx="5"/><path d="M8 13h3M9.5 11.5v3M15.5 12.5h.01M17.5 14.5h.01"/>',
    castle: '<path d="M5 21V9l3 2 4-5 4 5 3-2v12z"/><path d="M10 21v-5h4v5"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3M10 20h4M12 13v7"/>',
    pay: '<rect x="3" y="6" width="18" height="12" rx="3"/><path d="M3 10h18"/>',
    map: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="8" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8 7l8 1M7.5 8.5l3.5 7.5M16.5 10l-3 6"/>',
    image: '<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M4 17l5-4 4 3 3-2 4 3"/>',
    wave: '<path d="M4 12h2l2-6 3 12 3-9 2 5h4"/>',
    trans: '<path d="M4 6h9M8.5 6v12M4 18h9M15 10h5M17.5 10v8M15 18h5"/>',
    card: '<rect x="3" y="6" width="18" height="12" rx="3"/><path d="M7 12h4"/>',
    timer: '<circle cx="12" cy="13" r="7"/><path d="M12 10v3l2 2M9 3h6"/>',
    note: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 9h6M9 13h6M9 17h4"/>',
    chev: '<path d="M14 6l-6 6 6 6"/>',
    back: '<path d="M9 6l6 6-6 6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    out: '<path d="M15 4h3.5A1.5 1.5 0 0 1 20 5.5v13A1.5 1.5 0 0 1 18.5 20H15"/><path d="M10 8l-4 4 4 4M6 12h9"/>',
    warn: '<path d="M12 4 21 19H3z"/><path d="M12 10v4M12 17h.01"/>',
    trash: '<path d="M4 7h16M9 7V5h6v2M6.5 7l.8 12.5h9.4L17.5 7"/>',
    shield: '<path d="M12 3.5 19 6v6c0 4-3 6.5-7 8.5C8 18.5 5 16 5 12V6z"/><path d="M9.5 12l1.8 1.8 3.2-3.4"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9 2 2 0 1 1-2.8 2.8 1.7 1.7 0 0 0-2.9 1.2 2 2 0 1 1-4 0 1.7 1.7 0 0 0-2.9-1.2 2 2 0 1 1-2.8-2.8 1.7 1.7 0 0 0 1.2-2.9 2 2 0 1 1 0-4 1.7 1.7 0 0 0 1.2-2.9 2 2 0 1 1 2.8-2.8 1.7 1.7 0 0 0 2.9-1.2 2 2 0 1 1 4 0 1.7 1.7 0 0 0 2.9 1.2 2 2 0 1 1 2.8 2.8 1.7 1.7 0 0 0-1.2 2.9 2 2 0 1 1 0 4z"/>',
    bag: '<path d="M4 8h16v11H4z"/><path d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>',
    edit: '<path d="M4 20h4l10-10-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    star: '<path d="M12 4l2.4 5 5.6.8-4 4 1 5.5-5-2.8-5 2.8 1-5.5-4-4 5.6-.8z"/>'
  };
  function ic(n, s) { s = s || 20; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + (I[n] || '') + '</svg>'; }

  /* ===== الحالة ===== */
  function done() { return JS('yn_done', {}); }
  function markDone(key) { var d = done(); d[key] = 1; LS('yn_done', JSON.stringify(d)); }
  function scores() { return JS('yn_scores', {}); }
  function name() { return LS('yn_name') || 'بطل'; }
  function totalLessons() { var n = 0; S().forEach(function (s) { s.u.forEach(function (u) { n += u.l.length; }); }); return n; }
  function doneCount() { var d = done(), n = 0; for (var k in d) if (d[k]) n++; return n; }
  function pct() { var t = totalLessons(); return t ? Math.min(100, Math.round(doneCount() / t * 100)) : 0; }
  function tasks() { return JS('yn_tasks', []); }
  function examDate() { return LS('yn_exam_date') || ''; }
  function daysLeft() {
    var d = examDate(); if (!d) return null;
    var ms = new Date(d + 'T00:00:00').getTime() - new Date().setHours(0, 0, 0, 0);
    return Math.round(ms / 86400000);
  }
  function lastLesson() { return JS('yn_last', null); }

  /* ===== التنقل ===== */
  var navOn = 'home';
  function setNav(k) {
    navOn = k;
    Array.prototype.forEach.call(document.querySelectorAll('.nav a'), function (a) {
      a.className = a.getAttribute('data-k') === k ? 'on' : '';
    });
  }
  function go(fn) { try { var ov = document.getElementById('waov'); if (ov) ov.remove(); } catch (e) { } try { fn(); } catch (e) { toast('حصلت مشكلة'); } }

  /* ===== الرئيسية ===== */

  /* ===== بانر المتابعة على واتس (مرة واحدة) ===== */
  var WA_DEFAULT = 'https://whatsapp.com/channel/0029VbA3JJc9hXExGYbEqH1X';
  function waLink() { return LS('yn_wa') || WA_DEFAULT; }
  function waBarOff() { LS('yn_wa_bar', '1'); var e = document.getElementById('wabar'); if (e) e.remove(); }
  function waSet(u) { LS('yn_wa', String(u || '').trim()); toast(u ? 'لينك واتس اتظبط ✓' : 'لينك واتس اتشال'); }
  function maybeWa() {
    try {
      if (!waLink()) return;
      if (LS('yn_wa_seen') === '1') return;
      showWa();
    } catch (e) { }
  }

  function waBar() {
    try { if (LS('yn_wa_bar') === '1') return ''; } catch (e) { }
    return '<div id="wabar" style="display:flex;align-items:center;gap:10px;background:#E7F6EE;border:1px solid #C8E9D6;border-radius:16px;padding:10px 12px;margin-bottom:10px">' +
      '<span style="width:30px;height:30px;border-radius:10px;background:#1B6E3C;color:#fff;display:grid;place-items:center;flex:0 0 30px">' + ic('wave', 17) + '</span>' +
      '<div style="flex:1;min-width:0" onclick="YN.waOpen()"><b style="display:block;font-size:12.8px;color:#12522C">تابع قناة واتساب</b><small style="display:block;font-size:11.5px;color:#3D7A57;margin-top:2px">كل جديد في يلا نذاكر يوصلك أول بأول</small></div>' +
      '<span onclick="YN.waOpen()" style="background:#1B6E3C;color:#fff;border-radius:10px;padding:7px 11px;font-size:11.5px;font-weight:700;white-space:nowrap">تابع</span>' +
      '<span onclick="YN.waBarOff()" style="color:#3D7A57;padding:2px 4px;font-size:16px;line-height:1">×</span></div>';
  }

  function showWa() {
    var old = document.getElementById('waov'); if (old) old.remove();
    try { LS('yn_wa_seen', '1'); } catch (e) { }
    var d = document.createElement('div');
    d.id = 'waov';
    d.setAttribute('style', 'position:fixed;inset:0;z-index:80;background:rgba(10,36,64,.55);display:flex;align-items:flex-end;justify-content:center;padding:14px');
    d.innerHTML = '<div style="width:100%;max-width:430px;background:#fff;border-radius:22px;padding:20px 18px 16px;text-align:center;box-shadow:0 18px 50px rgba(10,36,64,.25)">' +
      '<div style="width:52px;height:52px;border-radius:16px;background:#E7F6EE;color:#1B6E3C;display:grid;place-items:center;margin:0 auto 12px">' + ic('wave', 26) + '</div>' +
      '<b style="display:block;font-size:15.5px;color:var(--nv)">تابعنا على واتس</b>' +
      '<p style="font-size:12.8px;color:var(--mut);line-height:1.8;margin:8px 2px 14px">كل جديد في يلا نذاكر: دروس جديدة، ملخصات، وتنبيهات الامتحانات — توصلك على واتس.</p>' +
      '<button class="btn" style="width:100%" onclick="YN.waGo()">تابعنا على واتس</button>' +
      '<button class="btn gh" style="width:100%;margin-top:8px" onclick="YN.waLater()">بعدين</button></div>';
    document.body.appendChild(d);
  }
  function waGo() {
    var l = waLink(); LS('yn_wa_seen', '1');
    var ov = document.getElementById('waov'); if (ov) ov.remove();
    if (l) { try { window.open(l, '_blank'); } catch (e) { location.href = l; } }
  }
  function waLater() { LS('yn_wa_seen', '1'); var ov = document.getElementById('waov'); if (ov) ov.remove(); }

  function home() {
    setNav('home');
    setTimeout(function () { try { maybeWa(); } catch (e) { } }, 80);
    var p = pct(), dl = daysLeft(), last = lastLesson();
    var open = tasks().filter(function (t) { return !t.d; }).length;
    APP.innerHTML = waBar() + '<div class="top">' +
      '<div class="hello"><span>مساء الخير</span><span class="chip gold">' + ic('star', 13) + ' هدف النهاردة <bdi dir="ltr">' + p + '%</bdi></span></div>' +
      '<h1>عايز تعمل إيه النهاردة يا ' + esc(name()) + '؟</h1>' +
      '<div class="chips"><span class="chip">' + ic('bulb', 13) + ' ' + doneCount() + ' من ' + totalLessons() + ' درس</span>' +
      '<span class="chip">' + ic('exam', 13) + ' ' + (dl === null ? 'ضيف ميعاد امتحانك' : (dl >= 0 ? 'باقي ' + dl + ' يوم' : 'الامتحان فات')) + '</span></div>' +
      '<div class="search" onclick="YN.go(YN.search)">' + ic('search', 18) + '<span>اكتب… «عندي امتحان بكرة» أو اسم أي أداة</span></div>' +
      '<div class="goal"><i style="width:' + Math.max(3, p) + '%"></i></div>' +
      '</div>' +

      '<div class="card resume" onclick="' + (last ? 'YN.go(function(){YN.lesson(' + last.i + ',' + last.j + ',' + last.k + ')})' : 'YN.go(YN.subjects)') + '">' +
        '<span class="play">' + ic('play', 18) + '</span>' +
        '<div><b>' + (last ? 'كمل من مكان ما وقفت' : 'ابدأ من أول درس') + '</b><small>' + (last ? esc(last.t) : 'اختار مادتك وابدأ') + '</small></div>' +
      '</div>' +

      '<div class="two">' +
        '<div class="card mini gold" onclick="YN.go(YN.examDate)"><i>' + ic('cal', 18) + '</i><b>عداد الامتحانات</b><small>ضيف ميعاد امتحانك</small></div>' +
        '<div class="card mini" onclick="YN.go(YN.tasksPage)"><i>' + ic('task', 18) + '</i><b>مهام النهاردة</b><small>' + (open ? open + ' مهمة مفتوحة' : 'رتّب مهامك') + '</small></div>' +
      '</div>' +

      '<div class="three">' +
        '<div class="q3" onclick="YN.go(YN.assistant)"><i>' + ic('bulb', 17) + '</i><b>المساعد الذكي</b><small>اسأل أي حاجة</small></div>' +
        '<div class="q3" onclick="YN.go(YN.subjects)"><i>' + ic('book', 17) + '</i><b>ملفاتي بالمادة</b><small>شنطة كل مادة</small></div>' +
        '<div class="q3" onclick="YN.go(YN.tasksPage)"><i>' + ic('task', 17) + '</i><b>مهامي</b><small>رتّب يومك</small></div>' +
      '</div>' +

      '<h2 class="h">الأقسام</h2><div class="secs">' +
        sec('bulb', 'الشرح والفهم', 'اسأل عن درسك وافهمه', 'YN.assistant') +
        sec('book', 'منهجي', 'كتب جاهزة للمذاكرة', 'YN.subjects') +
        sec('list', 'مراجعة الامتحان', 'راجع درسك قبل الامتحان', 'YN.examReview') +
        sec('exam', 'الواجب والامتحانات', 'حل واختبر نفسك', 'YN.examPick') +
        sec('mic', 'الدروس والمحاضرات', 'اسمع درسك', 'YN.subjects') +
        sec('studio', 'استوديو المنهج', 'اتفرج واسمع درسك', 'YN.videos') +
        sec('course', 'الدورات', 'كورسات خطوة بخطوة', 'YN.assistant', 1) +
        sec('repeat', 'الحفظ والمراجعة', 'احفظ درسك وراجعه', 'YN.review') +
      '</div>' +

      '<div class="box" style="margin-top:12px" onclick="YN.go(YN.lab)"><div class="bh"><b>المعمل</b><span>جرّب بإيدك وافهم أكتر</span></div>' +
        '<div style="display:flex;align-items:center;gap:10px;color:var(--mut);font-size:12.5px">' + ic('lab', 22) + ' مساحة تجارب وأسئلة تفاعلية</div></div>' +

      '<div class="box"><div class="bh"><b>ألعاب المذاكرة</b><span onclick="YN.go(YN.games)">كل الألعاب ›</span></div>' +
        '<div class="games">' + game('castle', 'مملكة المذاكرة') + game('game', 'ألعاب من دروسك') + game('people', 'تحدى أصدقائك') + game('star', 'تحدى اليوم') + game('trophy', 'إنجازاتي') + '</div></div>' +

      '<div class="box"><div class="bh"><b>أدوات سريعة</b><span onclick="YN.go(YN.tools)">كل الأدوات ›</span></div>' +
        '<div class="tools">' + tool('timer', 'مؤقت التركيز', 'YN.focus') + tool('card', 'كروت سؤال', 'YN.cardsPick') + tool('exam', 'امتحان تلعبه', 'YN.examPick') + tool('cal', 'عداد الامتحانات', 'YN.examDate') + tool('task', 'مهامي', 'YN.tasksPage') + tool('note', 'ملاحظاتي', 'YN.notes') + tool('map', 'خريطة ذهنية', 'YN.aiTool(\'mindmap\')') + tool('wave', 'ملخص صوتي', 'YN.aiTool(\'summary\')') + '</div></div>' +

      '<div class="box"><div class="bh"><b>خطتي</b><span>نظم يومك ووقتك</span></div>' +
        '<div class="tools">' + tool('cal', 'ورقة اليوم', 'YN.tasksPage') + tool('task', 'جدول مذاكرة', 'YN.tasksPage') + tool('repeat', 'خطة المراجعة', 'YN.review') + tool('star', 'إنجازاتي', 'YN.stats') + '</div></div>' +

      '<div class="two">' +
        '<div class="card mini" onclick="YN.go(YN.pay)"><i>' + ic('pay', 18) + '</i><b>دفعاتي</b><small>الاشتراك والباقات</small></div>' +
        '<div class="card mini gold" onclick="YN.go(YN.rank)"><i>' + ic('trophy', 18) + '</i><b>المتصدرين</b><small>من بذاكر أكتر</small></div>' +
      '</div>';
    window.scrollTo(0, 0);
  }
  function sec(icon, t, s, expr, soonFlag) {
    return '<div class="sec" onclick="YN.go(' + (soonFlag ? 'YN.soon' : expr) + ')"><i>' + ic(icon, 18) + '</i><div><b>' + t + (soonFlag ? '<span class="soon">قريبًا</span>' : '') + '</b><small>' + s + '</small></div></div>';
  }
  function game(icon, t) { return '<div class="game" onclick="YN.go(YN.games)"><i>' + ic(icon, 17) + '</i><b>' + t + '</b></div>'; }
  function tool(icon, t, expr) { return '<div class="tool" onclick="YN.go(' + expr + ')"><i>' + ic(icon, 16) + '</i><b>' + t + '</b></div>'; }

  /* ===== المواد ===== */
  function subjects() {
    setNav('home');
    var h = '<div class="top"><div class="hello"><span>منهجي</span><span class="chip">' + S().length + ' مواد</span></div><h1>اختار مادتك وابدأ</h1>' +
      '<div class="search" onclick="YN.go(YN.search)">' + ic('search', 18) + '<span>دوّر على درس أو سؤال</span></div></div><div class="subs">';
    S().forEach(function (s, i) {
      var n = 0, d = 0;
      s.u.forEach(function (u, j) { u.l.forEach(function (l, k) { n++; if (done()[i + '-' + j + '-' + k]) d++; }); });
      var p = n ? Math.round(d / n * 100) : 0;
      h += '<div class="sub" onclick="YN.go(function(){YN.subject(' + i + ')})"><em style="display:grid;place-items:center;width:34px;height:34px;border-radius:11px;background:var(--soft);color:var(--nv)">' + ic('book', 19) + '</em><b>' + esc(s.ar || s.n) + '</b>' +
        '<small>' + s.u.length + ' وحدة · ' + n + ' درس</small><div class="bar"><i style="width:' + p + '%"></i></div></div>';
    });
    APP.innerHTML = h + '</div>';
    window.scrollTo(0, 0);
  }
  function subject(i) {
    var s = S()[i]; if (!s) return home();
    var h = waBar() + '<div class="hero"><span class="back" onclick="YN.go(YN.subjects)">' + ic('back', 14) + ' كل المواد</span><h1>' + esc(s.ar || s.n) + '</h1></div>';
    s.u.forEach(function (u, j) {
      h += '<div class="unit">' + esc(u.n || ('وحدة ' + (j + 1))) + '</div>';
      u.l.forEach(function (l, k) {
        var key = i + '-' + j + '-' + k, isDone = !!done()[key];
        h += '<div class="lrow" onclick="YN.go(function(){YN.lesson(' + i + ',' + j + ',' + k + ')})"><i>' + (isDone ? ic('check', 15) : (k + 1)) + '</i>' +
          '<div><b>' + esc(l[0]) + '</b><small>' + ((l[2] || []).length) + ' سؤال' + (isDone ? ' · <span class="done">خلصته</span>' : '') + '</small></div></div>';
      });
    });
    APP.innerHTML = h;
    window.scrollTo(0, 0);
  }

  /* ===== الدرس ===== */
  function lesson(i, j, k) {
    var s = S()[i], u = s && s.u[j], l = u && u.l[k]; if (!l) return home();
    LS('yn_last', JSON.stringify({ i: i, j: j, k: k, t: l[0] }));
    var key = i + '-' + j + '-' + k, sm = sum(i, j, k), bk = book(i, j, k);
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YN.go(function(){YN.subject(' + i + ')})">' + ic('back', 14) + ' ' + esc(s.ar || s.n) + '</span>' +
      '<h1 dir="auto">' + esc(l[0]) + '</h1></div>' +
      '<div class="body" dir="auto" style="text-align:start">' + clean(l[1]) + '</div>' +
      (sm ? '<div class="sum" dir="auto" style="text-align:start">' + clean(sm) + '</div>' : '') +
      (bk ? '<div class="body" dir="auto" style="margin-top:10px;text-align:start">' + clean(bk) + '</div>' : '') +
      '<button class="btn" onclick="YN.go(function(){YN.quiz(' + i + ',' + j + ',' + k + ')})">' + ic('exam', 18) + ' امتحن نفسك في الدرس</button>' +
      '<button class="btn gh" onclick="YN.go(function(){YN.cards(' + i + ',' + j + ',' + k + ')})">' + ic('card', 18) + ' كروت مراجعة</button>' +
      '<button class="btn gh" onclick="YN.go(YN.review)">' + ic('repeat', 18) + ' ضيفه للمراجعة</button>';
    window.scrollTo(0, 0);
  }

  /* ===== امتحان ===== */
  var Q = null;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function buildQuiz(list, title, key) {
    var qs = [];
    list.forEach(function (x) {
      var opts = shuffle([x.q[1], x.q[2], x.q[3]].filter(Boolean));
      if (!x.q[0] || opts.length < 2) return;
      qs.push({ t: x.q[0], o: opts, c: x.q[1], ref: x.ref });
    });
    if (!qs.length) { toast('مفيش أسئلة في الدرس ده'); return; }
    Q = { list: qs, i: 0, right: 0, title: title, key: key, wrong: [] };
    renderQ();
  }
  function quiz(i, j, k) {
    var l = S()[i].u[j].l[k];
    buildQuiz((l[2] || []).map(function (q) { return { q: q }; }), l[0], i + '-' + j + '-' + k);
  }
  function examPick() {
    var sub = S();
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YN.go(YN.home)">' + ic('back', 14) + ' الرئيسية</span><h1>امتحن نفسك</h1></div>' +
      '<div class="subs">' + sub.map(function (s, i) {
        return '<div class="sub" onclick="YN.go(function(){YN.exam(' + i + ')})"><em style="display:grid;place-items:center;width:34px;height:34px;border-radius:11px;background:var(--soft);color:var(--nv)">' + ic('book', 19) + '</em><b>' + esc(s.ar || s.n) + '</b><small>امتحان ١٠ أسئلة</small></div>';
      }).join('') + '</div>';
    window.scrollTo(0, 0);
  }
  function exam(i) {
    var all = [];
    S()[i].u.forEach(function (u, j) { u.l.forEach(function (l, k) { (l[2] || []).forEach(function (q) { all.push({ q: q, ref: l[0] }); }); }); });
    buildQuiz(shuffle(all).slice(0, 10), S()[i].ar || 'امتحان', 'exam-' + i);
  }
  function renderQ() {
    if (Q.i >= Q.list.length) return resultQ();
    var q = Q.list[Q.i], w = Math.round(Q.i / Q.list.length * 100);
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YN.go(YN.home)">' + ic('back', 14) + ' خروج</span><h1>' + esc(Q.title) + '</h1></div>' +
      '<div class="prog"><i style="width:' + w + '%"></i></div>' +
      '<div class="qhead"><span>سؤال ' + (Q.i + 1) + ' من ' + Q.list.length + '</span><span>' + Q.right + ' صح</span></div>' +
      '<div class="qtext" dir="auto">' + esc(q.t) + '</div>' +
      q.o.map(function (o, idx) { return '<div class="opt" data-i="' + idx + '" onclick="YN.pick(this)"><span>' + esc(o) + '</span></div>'; }).join('');
    window.scrollTo(0, 0);
  }
  function pick(el) {
    if (el.parentNode.getAttribute('data-locked')) return;
    el.parentNode.setAttribute('data-locked', '1');
    var q = Q.list[Q.i], v = el.textContent.trim();
    Array.prototype.forEach.call(document.querySelectorAll('.opt'), function (o) {
      if (o.textContent.trim() === q.c) o.className = 'opt ok';
      else if (o === el) o.className = 'opt no';
    });
    if (v === q.c) Q.right++; else { try { Q.wrong.push(String(q.t).slice(0, 160)); } catch (e) {} }
    setTimeout(function () { Q.i++; renderQ(); }, 900);
  }
  function resultQ() {
    var p = Math.round(Q.right / Q.list.length * 100);
    if (Q.key && p >= 60) markDone(Q.key);
    var sc = scores(); sc[Q.key || 'exam'] = Math.max(sc[Q.key || 'exam'] || 0, p); LS('yn_scores', JSON.stringify(sc));
    try { var wr = JS('yn_wrong', {}); wr[Q.key || 'exam'] = (Q.wrong || []).slice(0, 20); LS('yn_wrong', JSON.stringify(wr)); } catch (e) {}
    APP.innerHTML = '<div class="hero"><h1>نتيجتك</h1></div>' +
      '<div class="card" style="text-align:center;padding:26px 16px"><div style="font-size:44px;font-weight:800;color:var(--nv)">' + p + '%</div>' +
      '<p style="color:var(--mut);font-size:13.5px">' + Q.right + ' صح من ' + Q.list.length + '</p>' +
      '<div class="bar" style="margin-top:12px"><i style="width:' + p + '%"></i></div></div>' +
      '<button class="btn" onclick="YN.go(YN.home)">تمام</button>' +
      '<button class="btn gh" onclick="YN.go(function(){Q.i=0;Q.right=0;renderQ()})">جرّب تاني</button>';
    window.scrollTo(0, 0);
  }

  /* ===== كروت ===== */
  function cardsPick() {
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YN.go(YN.home)">' + ic('back', 14) + ' الرئيسية</span><h1>كروت سؤال وجواب</h1></div>' +
      '<p style="color:var(--mut);font-size:13.5px;margin:0 2px 12px">اختار مادة، وهنجهزلك كروت من أسئلتها.</p>' +
      '<div class="subs">' + S().map(function (s, i) { return '<div class="sub" onclick="YN.go(function(){YN.cardsFromSubject(' + i + ')})"><em style="display:grid;place-items:center;width:34px;height:34px;border-radius:11px;background:var(--soft);color:var(--nv)">' + ic('book', 19) + '</em><b>' + esc(s.ar || s.n) + '</b></div>'; }).join('') + '</div>';
  }
  var C = null;
  function cardsFromSubject(i) {
    var all = [];
    S()[i].u.forEach(function (u, j) { u.l.forEach(function (l, k) { (l[2] || []).forEach(function (q) { all.push(q); }); }); });
    if (!all.length) return toast('مفيش أسئلة');
    C = { list: shuffle(all).slice(0, 12), i: 0 };
    renderCard();
  }
  function cards(i, j, k) {
    var l = S()[i].u[j].l[k];
    C = { list: (l[2] || []), i: 0 };
    if (!C.list.length) return toast('مفيش أسئلة في الدرس ده');
    renderCard();
  }
  function renderCard() {
    var q = C.list[C.i];
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YN.go(YN.home)">' + ic('back', 14) + ' خروج</span><h1>كروت مراجعة</h1></div>' +
      '<div class="qhead"><span>كارت ' + (C.i + 1) + ' من ' + C.list.length + '</span></div>' +
      '<div class="card" style="min-height:200px;display:flex;flex-direction:column;justify-content:center;gap:12px;text-align:center">' +
      '<div dir="auto" style="font-size:16px;font-weight:700;line-height:1.7">' + esc(q[0]) + '</div>' +
      '<div id="ans" style="display:none;font-size:15px;color:var(--ok);font-weight:800">' + esc(q[1]) + '</div></div>' +
      '<button class="btn" id="flip" onclick="YN.flip()">اقلب الكارت</button>' +
      '<button class="btn gh" onclick="YN.nextCard()">الكارت اللي بعده</button>';
  }
  function flip() { var a = $('ans'); if (a) a.style.display = ''; }
  function nextCard() { if (!C) return; C.i = (C.i + 1) % C.list.length; renderCard(); }

  /* ===== أدوات ===== */
  function tools() {
    setNav('home');
    APP.innerHTML = '<div class="top"><div class="hello"><span>أدوات</span></div><h1>أدوات المذاكرة</h1></div><div class="grid2">' +
      tile('timer', 'مؤقت التركيز', '٢٥ دقيقة تركيز', 'YN.focus') +
      tile('card', 'كروت سؤال وجواب', 'مراجعة سريعة', 'YN.cardsPick') +
      tile('exam', 'امتحان سريع', 'اختبر نفسك', 'YN.examPick') +
      tile('cal', 'عداد الامتحانات', 'ضيف ميعادك', 'YN.examDate') +
      tile('task', 'مهام النهاردة', 'رتّب يومك', 'YN.tasksPage') +
      tile('note', 'ملاحظاتي', 'اكتب اللي بتحتاجه', 'YN.notes') +
      tile('repeat', 'خطة المراجعة', 'راجع اللي خلصته', 'YN.review') +
      tile('star', 'إنجازاتي', 'شوف تقدمك', 'YN.stats') +
      '</div>';
  }
  function tile(icon, t, s, expr) { return '<div class="tile" onclick="YN.go(' + expr + ')"><i>' + ic(icon, 18) + '</i><b>' + t + '</b><small>' + s + '</small></div>'; }

  var FT = null;
  function focus() {
    setNav('home');
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YN.go(YN.tools)">' + ic('back', 14) + ' الأدوات</span><h1>مؤقت التركيز</h1></div>' +
      '<div class="card"><div class="timer" id="tm">25:00</div>' +
      '<button class="btn" id="ftb" onclick="YN.timerToggle()">ابدأ</button>' +
      '<button class="btn gh" onclick="YN.timerReset()">صفّر</button></div>';
    FT = { left: 25 * 60, run: false, id: null };
  }
  function timerToggle() {
    if (!FT) return;
    if (FT.run) { clearInterval(FT.id); FT.run = false; $('ftb').textContent = 'ابدأ'; return; }
    FT.run = true; $('ftb').textContent = 'وقّف';
    FT.id = setInterval(function () {
      FT.left--;
      if (FT.left <= 0) { clearInterval(FT.id); FT.run = false; FT.left = 25 * 60; toast('خلصت جلسة تركيز 👏'); }
      var m = Math.floor(FT.left / 60), s = FT.left % 60;
      var el = $('tm'); if (el) el.textContent = m + ':' + (s < 10 ? '0' : '') + s;
    }, 1000);
  }
  function timerReset() { if (FT) { clearInterval(FT.id); FT = { left: 25 * 60, run: false, id: null }; var el = $('tm'); if (el) el.textContent = '25:00'; var b = $('ftb'); if (b) b.textContent = 'ابدأ'; } }

  function examDatePage() {
    setNav('home');
    var d = examDate(), dl = daysLeft();
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YN.go(YN.home)">' + ic('back', 14) + ' الرئيسية</span><h1>عداد الامتحانات</h1></div>' +
      '<div class="card"><b style="font-size:15px">' + (d ? (dl >= 0 ? 'باقي ' + dl + ' يوم على امتحانك' : 'الامتحان كان قبل ' + Math.abs(dl) + ' يوم') : 'ضيف ميعاد امتحانك') + '</b>' +
      '<input id="exd" type="date" value="' + (d || '') + '" style="width:100%;margin-top:12px;padding:12px;border-radius:12px;border:1px solid var(--bd);font-family:inherit;font-size:15px">' +
      '<button class="btn" onclick="YN.saveExamDate()">احفظ</button></div>';
  }
  function saveExamDate() { var v = ($('exd') || {}).value || ''; LS('yn_exam_date', v); toast('اتحفظ ✓'); home(); }

  function tasksPage() {
    setNav('home');
    var t = tasks();
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YN.go(YN.home)">' + ic('back', 14) + ' الرئيسية</span><h1>مهام النهاردة</h1></div>' +
      '<div class="card" style="display:flex;gap:8px"><input id="nt" placeholder="اكتب مهمة…" style="flex:1;padding:12px;border-radius:12px;border:1px solid var(--bd);font-family:inherit;font-size:14px">' +
      '<button class="btn" style="width:auto;margin:0;padding:12px 16px" onclick="YN.addTask()">' + ic('plus', 18) + '</button></div>' +
      '<div style="margin-top:12px">' + (t.length ? t.map(function (x, i) {
        return '<div class="row" onclick="YN.toggleTask(' + i + ')"><i>' + (x.d ? ic('check', 15) : ic('task', 15)) + '</i><div><b style="' + (x.d ? 'text-decoration:line-through;opacity:.55' : '') + '">' + esc(x.t) + '</b></div></div>';
      }).join('') : '<p style="color:var(--mut);text-align:center;font-size:13.5px">لسه مفيش مهام — اكتب أول مهمة فوق.</p>') + '</div>';
  }
  function addTask() { var v = ($('nt') || {}).value || ''; if (!v.trim()) return; var t = tasks(); t.push({ t: v.trim(), d: 0 }); LS('yn_tasks', JSON.stringify(t)); tasksPage(); }
  function toggleTask(i) { var t = tasks(); if (t[i]) { t[i].d = t[i].d ? 0 : 1; LS('yn_tasks', JSON.stringify(t)); tasksPage(); } }

  function notes() {
    setNav('home');
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YN.go(YN.tools)">' + ic('back', 14) + ' الأدوات</span><h1>ملاحظاتي</h1></div>' +
      '<div class="card"><textarea id="nts" style="width:100%;min-height:220px;border:0;outline:none;font-family:inherit;font-size:14.5px;line-height:1.9;resize:vertical">' + esc(LS('yn_notes') || '') + '</textarea>' +
      '<button class="btn" onclick="YN.saveNotes()">احفظ</button></div>';
  }
  function saveNotes() { LS('yn_notes', ($('nts') || {}).value || ''); toast('اتحفظ ✓'); }

  function review() {
    setNav('home');
    var d = done(), list = [];
    S().forEach(function (s, i) { s.u.forEach(function (u, j) { u.l.forEach(function (l, k) { if (d[i + '-' + j + '-' + k]) list.push({ i: i, j: j, k: k, t: l[0], s: s.ar }); }); }); });
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YN.go(YN.home)">' + ic('back', 14) + ' الرئيسية</span><h1>الحفظ والمراجعة</h1></div>' +
      (list.length ? list.map(function (x) {
        return '<div class="lrow" onclick="YN.go(function(){YN.lesson(' + x.i + ',' + x.j + ',' + x.k + ')})"><i>' + ic('check', 15) + '</i><div><b>' + esc(x.t) + '</b><small>' + esc(x.s) + '</small></div></div>';
      }).join('') : '<p style="color:var(--mut);text-align:center;font-size:13.5px;margin-top:24px">لسه مفيش دروس خلصتها — أول ما تخلص درس هيتضاف هنا.</p>');
  }


  /* ===== مراجعة نص السنة ===== */
  function examReview() {
    setNav('home');
    var SS = S(), n = 0, short = 0;
    SS.forEach(function (s) { s.u.forEach(function (u) { u.l.forEach(function (l) { n++; if (String(l[1] || '').replace(/<[^>]+>/g, ' ').trim().length < 40) short++; }); }); });
    var h = '<div class="hero"><span class="back" onclick="YN.go(YN.home)">' + ic('back', 14) + ' الرئيسية</span><h1>مراجعة نص السنة</h1><p style="margin:6px 0 0;font-size:12.5px;opacity:.85">امتحان ٩ يناير · المنهج كله من أوله لآخره</p></div>';
    h += '<div class="grid2">' + tile2('دروس للمراجعة', n + '') + tile2('مواد', SS.length + '') + '</div>';
    if (short) h += '<div class="card" style="margin-top:12px;background:#FDF3DC;border-color:#F0DCA8"><b style="font-size:13px;color:#8A6414">' + short + ' درس ملخصه ناقص</b><small style="display:block;font-size:12px;color:#8A6414;margin-top:4px">هتلاقي عليهم علامة «ملخص ناقص» جوه المادة.</small></div>';
    h += SS.map(function (s, i) {
      var cnt = 0; s.u.forEach(function (u) { cnt += u.l.length; });
      return '<div class="card" style="margin-bottom:10px" onclick="YN.go(function(){YN.examReviewSubject(' + i + ')})"><div style="display:flex;align-items:center;gap:12px">' +
        '<span style="width:42px;height:42px;border-radius:14px;background:var(--soft);color:var(--nv);display:grid;place-items:center;flex:0 0 42px">' + ic('book', 18) + '</span>' +
        '<div style="flex:1;min-width:0"><b style="font-size:14.5px" dir="auto">' + esc(s.ar || s.n) + '</b><small style="display:block;color:var(--mut);font-size:12px;margin-top:3px">' + cnt + ' درس · ' + s.u.length + ' وحدة</small></div>' +
        '<span style="color:#B6C0CE;transform:scaleX(-1)">' + ic('chev', 16) + '</span></div></div>';
    }).join('');
    APP.innerHTML = h; window.scrollTo(0, 0);
  }
  function examReviewSubject(i) {
    setNav('home');
    var s = S()[i]; if (!s) return examReview();
    var h = '<div class="hero"><span class="back" onclick="YN.go(YN.examReview)">' + ic('back', 14) + ' كل المواد</span><h1 dir="auto">' + esc(s.ar || s.n) + '</h1><p style="margin:6px 0 0;font-size:12.5px;opacity:.85">مراجعة نص السنة · ' + s.u.length + ' وحدة</p></div>';
    s.u.forEach(function (u) {
      h += '<h2 class="h" dir="auto" style="font-size:14.5px;line-height:1.55;margin:18px 2px 8px">' + esc(u.n) + '</h2>';
      u.l.forEach(function (l, k) {
        var body = String(l[1] || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        var isShort = body.length < 40;
        var qs = l[2] || [];
        var inner = (body ? '<div class="body" dir="auto" style="margin-top:10px;font-size:13px;line-height:1.75;text-align:start">' + esc(body) + '</div>' : '') +
          (qs.length ? '<div style="margin-top:12px"><small style="font-size:11.5px;color:var(--mut);display:block;margin-bottom:6px">أسئلة سريعة</small>' + qs.map(function (q) {
            return '<details style="margin-top:6px;background:var(--soft);border-radius:12px;padding:8px 10px"><summary style="font-size:12.5px;cursor:pointer" dir="auto">' + esc(q[0]) + '</summary><div style="font-size:12.5px;margin-top:6px;color:#1E6B3A" dir="auto">الإجابة: ' + esc(q[1]) + '</div></details>';
          }).join('') + '</div>' : '');
        h += '<details class="card" style="margin-bottom:8px;padding:12px 14px"><summary style="cursor:pointer" dir="auto"><b style="font-size:13.5px;line-height:1.5">' + esc(l[0]) + '</b>' +
          (isShort ? ' <span style="font-size:10.5px;background:#FDF3DC;color:#8A6414;border-radius:8px;padding:2px 7px;white-space:nowrap">ملخص ناقص</span>' : '') + '</summary>' + inner + '</details>';
      });
    });
    APP.innerHTML = h; window.scrollTo(0, 0);
  }


  /* ===== إعدادات ===== */
  function settings() {
    setNav('account');
    var mail = LS('yn_email') || '';
    var h = '<div class="hero"><span class="back" onclick="YN.go(YN.account)">' + ic('back', 14) + ' حسابي</span><h1>الإعدادات</h1></div>';
    h += '<div class="card"><b style="font-size:14px">اسمك</b><div style="display:flex;gap:8px;margin-top:10px"><input id="stn" value="' + esc(name()) + '" style="flex:1;padding:11px;border-radius:12px;border:1px solid var(--bd);font-family:inherit;font-size:13.5px"><button class="btn" style="flex:0 0 auto" onclick="YN.saveName()">حفظ</button></div></div>';
    h += '<div class="card"><b style="font-size:14px">قناة واتساب</b><p style="font-size:12.3px;color:var(--mut);line-height:1.7;margin:6px 0 10px">كل جديد في يلا نذاكر يوصلك على القناة.</p><button class="btn gh" onclick="YN.waOpen()">افتح القناة</button></div>';
    h += '<div class="card"><b style="font-size:14px">الحساب</b><p style="font-size:12.3px;color:var(--mut);line-height:1.7;margin:6px 0 10px">' + (mail ? esc(mail) : 'حساب ضيف — مش مربوط بإيميل') + '</p>' +
      '<button class="btn gh" onclick="YN.go(function(){ if (window.YNX && YNX.auth) YNX.auth(); })">' + (mail ? 'تغيير الحساب' : 'تسجيل الدخول') + '</button></div>';
    h += '<div class="card"><b style="font-size:14px">البيانات</b><p style="font-size:12.3px;color:var(--mut);line-height:1.7;margin:6px 0 10px">تقدمك ونقطك محفوظين على جهازك وحسابك. مسحهم مش ممكن الرجوع فيه.</p>' +
      '<button class="btn" style="background:#C0392B" onclick="YN.go(YN.delAsk)">' + ic('trash', 17) + ' حذف البيانات</button></div>';
    APP.innerHTML = h; window.scrollTo(0, 0);
  }
  function saveName() {
    var v = ($('stn') || {}).value || '';
    if (v.trim()) { LS('yn_name', v.trim()); toast('اتحفظ ✓'); settings(); }
  }
  function logout() {
    if (window.YNX && YNX.logout) { YNX.logout(); }
    else { LS('yn_uid', ''); LS('yn_email', ''); toast('خرجت من الحساب'); home(); }
  }
  function aiTool(kind) {
    try {
      if (window.YNAI && YNAI._st) {
        YNAI._st.kinds = {}; YNAI._st.kinds[kind] = 1;
        YN.go(YNAI.hub);
        return;
      }
    } catch (e) { }
    toast('مش متاح دلوقتي');
  }

  function stats() {
    setNav('home');
    var p = pct(), d = doneCount(), sc = scores(), keys = Object.keys(sc);
    var avg = keys.length ? Math.round(keys.reduce(function (a, k) { return a + sc[k]; }, 0) / keys.length) : 0;
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YN.go(YN.home)">' + ic('back', 14) + ' الرئيسية</span><h1>إنجازاتي</h1></div>' +
      '<div class="grid2">' + tile2('دروس خلصتها', d + ' من ' + totalLessons()) + tile2('نسبة المنهج', p + '%') + tile2('متوسط الامتحانات', avg + '%') + tile2('امتحانات محلولة', keys.length) + '</div>' +
      '<div class="card" style="margin-top:12px"><b style="font-size:14px">تقدمك</b><div class="bar" style="margin-top:10px"><i style="width:' + p + '%"></i></div></div>';
  }
  function tile2(t, v) { return '<div class="tile"><b style="font-size:19px;color:var(--nv)">' + v + '</b><small>' + t + '</small></div>'; }

  function search() {
    setNav('home');
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YN.go(YN.home)">' + ic('back', 14) + ' الرئيسية</span><h1>دوّر</h1></div>' +
      '<div class="card"><input id="sq" placeholder="اكتب اسم درس أو مادة…" oninput="YN.doSearch()" style="width:100%;padding:13px;border-radius:12px;border:1px solid var(--bd);font-family:inherit;font-size:14.5px"></div>' +
      '<div id="sr" style="margin-top:12px"></div>';
  }
  function doSearch() {
    var v = (($('sq') || {}).value || '').trim();
    var out = $('sr'); if (!out) return;
    if (v.length < 2) { out.innerHTML = ''; return; }
    var res = [];
    S().forEach(function (s, i) { s.u.forEach(function (u, j) { u.l.forEach(function (l, k) { if (l[0].indexOf(v) >= 0 || (s.ar || '').indexOf(v) >= 0) res.push({ i: i, j: j, k: k, t: l[0], s: s.ar }); }); }); });
    out.innerHTML = res.slice(0, 30).map(function (x) {
      return '<div class="lrow" onclick="YN.go(function(){YN.lesson(' + x.i + ',' + x.j + ',' + x.k + ')})"><i>' + ic('book', 15) + '</i><div><b>' + esc(x.t) + '</b><small>' + esc(x.s) + '</small></div></div>';
    }).join('') || '<p style="color:var(--mut);text-align:center;font-size:13px">مفيش نتايج</p>';
  }

  function pay() { soon(); }
  function rank() { soon(); }
  function games() { soon(); }
  function lab() { soon(); }
  function assistant() { soon(); }
  function videos() { soon(); }

  function library() {
    setNav('library');
    APP.innerHTML = '<div class="top"><div class="hello"><span>مكتبتي</span></div><h1>كتبك وملفاتك</h1></div>' +
      '<div class="grid2">' + S().map(function (s, i) { return '<div class="tile" onclick="YN.go(function(){YN.subject(' + i + ')})"><i>' + ic('book', 18) + '</i><b>' + esc(s.ar || s.n) + '</b><small>' + s.u.length + ' وحدة</small></div>'; }).join('') + '</div>';
  }
  function community() {
    setNav('community');
    APP.innerHTML = '<div class="top"><div class="hello"><span>المجتمع</span></div><h1>بذاكر مع مين؟</h1></div>' +
      '<div class="card" style="text-align:center;padding:34px 16px"><div style="font-size:34px">🤝</div><b style="display:block;margin:10px 0 6px">قريبًا</b><small style="color:var(--mut);font-size:13px">مجتمع الطلبة والتحديات بين الأصدقاء جاي قريب.</small></div>';
  }

  /* ===== حسابي ===== */
  function account() {
    setNav('account');
    var n = name(), L = (n || '?').trim().charAt(0).toUpperCase();
    APP.innerHTML = '<div class="acc-hero"><div class="av">' + esc(L) + '</div><b>' + esc(n) + '</b><br><span>' + ic('shield', 13) + ' حسابك في يلا نذاكر</span></div>' +
      '<div class="two"><div class="card mini" onclick="YN.go(YN.editName)"><i>' + ic('edit', 18) + '</i><b>تعديل البيانات</b><small>الاسم</small></div>' +
      '<div class="card mini" onclick="YN.go(function(){ if (window.YNX && YNX.auth) YNX.auth(); else toast(\'مش متاح دلوقتي\'); })"><i>' + ic('shield', 18) + '</i><b>حساب جوجل</b><small>' + (LS('yn_email') ? esc(LS('yn_email')) : 'مش مربوط') + '</small></div></div>' +
      '<div class="card" onclick="YN.go(YN.settings)"><div style="display:flex;align-items:center;gap:10px"><i style="width:32px;height:32px;border-radius:10px;background:var(--soft);display:grid;place-items:center;color:var(--nv)">' + ic('gear', 17) + '</i><div><b style="font-size:14px">الإعدادات</b><small style="color:var(--mut);font-size:11.5px">اسمك والواتساب والبيانات</small></div></div></div>' +
      '<h2 class="h">عن التطبيق</h2>' +
      row('bag', 'الباقات والاشتراك', 'الترم والمسة — كل المميزات', 'YN.go(YN.soon)') +
      row('shield', 'سياسة الخصوصية', 'كيف نتعامل مع بياناتك', 'YN.go(YN.privacy)') +
      row('info', 'عن التطبيق', 'يلا نذاكر — رفيقك في المذاكرة', 'YN.go(YN.about)') +
      '<button class="btn gh" onclick="YN.go(YN.logout)">' + ic('out', 18) + ' تسجيل الخروج</button>' +
      '<div class="danger"><b>' + ic('warn', 14) + ' منطقة الخطر</b><p>حذف الحساب نهائي — حسابك وكل بياناتك بتتمسحوا ومافيش رجوع.</p>' +
      '<button class="btn" style="background:#C0392B" onclick="YN.go(YN.delAsk)">' + ic('trash', 17) + ' حذف الحساب</button></div>';
    window.scrollTo(0, 0);
  }
  function row(icon, t, s, fn) { return '<div class="row" onclick="' + fn + '"><i>' + ic(icon, 17) + '</i><div><b>' + t + '</b><small>' + s + '</small></div><span style="color:#B6C0CE;transform:scaleX(-1)">' + ic('chev', 16) + '</span></div>'; }
  function editName() {
    var v = prompt('اسمك إيه؟', name());
    if (v && v.trim()) { LS('yn_name', v.trim()); toast('اتحفظ ✓'); account(); }
  }
  function privacy() { toast('بياناتك محفوظة على جهازك وحسابك بس — مفيش إعلانات ولا مشاركة.'); }
  function about() { toast('يلا نذاكر — رفيقك في المذاكرة. النسخة ١.٠'); }
  function delAsk() { if (confirm('هتمسح كل بياناتك على الجهاز ده. متأكد؟')) { try { localStorage.clear(); } catch (e) {} toast('اتمسح'); home(); } }

  /* ===== الشريط ===== */
  function nav() {
    return '<div class="nav">' +
      '<a data-k="home" onclick="YN.go(YN.home)"><i>' + ic('home', 20) + '</i>الرئيسية</a>' +
      '<a data-k="library" onclick="YN.go(YN.library)"><i>' + ic('book', 20) + '</i>مكتبتي</a>' +
      '<a data-k="community" onclick="YN.go(YN.community)"><i>' + ic('people', 20) + '</i>المجتمع</a>' +
      '<a data-k="account" onclick="YN.go(YN.account)"><i>' + ic('user', 20) + '</i>حسابي</a>' +
      '</div>';
  }

  window.YN = {
    home: home, subjects: subjects, subject: subject, lesson: lesson, quiz: quiz, exam: exam, examPick: examPick,
    pick: pick, cardsPick: cardsPick, cards: cards, cardsFromSubject: cardsFromSubject, flip: flip, nextCard: nextCard,
    tools: tools, examReview: examReview, examReviewSubject: examReviewSubject, focus: focus, timerToggle: timerToggle, timerReset: timerReset,
    examDate: examDatePage, saveExamDate: saveExamDate, tasksPage: tasksPage, addTask: addTask, toggleTask: toggleTask,
    notes: notes, saveNotes: saveNotes, review: review, stats: stats, search: search, doSearch: doSearch,
    pay: pay, rank: rank, games: games, lab: lab, assistant: assistant, videos: videos,
    library: library, community: community, account: account, editName: editName, privacy: privacy, about: about, delAsk: delAsk,
    soon: soon, go: go, renderQ: renderQ, settings: settings, saveName: saveName, logout: logout, aiTool: aiTool, waGo: waGo, waLater: waLater, waSet: waSet, waLink: waLink, waOpen: function () { var l = waLink(); try { window.open(l, '_blank'); } catch (e) { location.href = l; } }, waBarOff: waBarOff
  };

  function boot() {
    if (!$('toast')) document.body.insertAdjacentHTML('beforeend', '<div id="toast"></div>');
    if (!document.querySelector('.nav')) document.body.insertAdjacentHTML('beforeend', nav());
    home();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
