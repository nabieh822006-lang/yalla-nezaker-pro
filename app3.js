/* يلا نذاكر — جدول الامتحانات وخطة المراجعة */
(function () {
  'use strict';
  var YN = window.YN || {};
  var $ = function (id) { return document.getElementById(id); };
  var APP = $('app');
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function LS(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function JS(k, d) { try { var v = JSON.parse(LS(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function toast(m) { var t = $('toast'); if (!t) return; t.textContent = m; t.className = 'on'; clearTimeout(toast._t); toast._t = setTimeout(function () { t.className = ''; }, 2100); }
  function ic(n, s) { s = s || 20; var d = { back: '<path d="M9 6l6 6-6 6"/>', cal: '<rect x="4" y="6" width="16" height="14" rx="3"/><path d="M8 3.5v4M16 3.5v4M4 11h16"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', plus: '<path d="M12 5v14M5 12h14"/>', trash: '<path d="M4 7h16M9 7V5h6v2M6.5 7l.8 12.5h9.4L17.5 7"/>', book: '<path d="M4 5.5h7v14H4zM13 5.5h7v14h-7z"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8v4l3 2"/>' }[n] || ''; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; }
  function S() { return window.S || []; }
  function setNav(k) { Array.prototype.forEach.call(document.querySelectorAll('.nav a'), function (a) { a.className = a.getAttribute('data-k') === k ? 'on' : ''; }); }
  function today0() { var d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function dayMs() { return 86400000; }
  function fmt(d) { try { return new Date(d).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return d; } }

  /* ===== الامتحانات ===== */
  var SEED = [
    { id: 'e1', s: 2, date: '2027-01-01', scope: 'lesson', u: 2, l: 8, t: 'ربط الطوب (الجصّاص)' },
    { id: 'e2', s: -1, date: '2027-01-09', scope: 'all', t: 'نص السنة — المنهج كله' }
  ];
  function exams() {
    var v = JS('yn_exams', null);
    if (!v) { v = SEED; LS('yn_exams', JSON.stringify(v)); }
    return v;
  }
  function saveExams(v) { LS('yn_exams', JSON.stringify(v)); }

  function lessonsOf(e) {
    var out = [];
    if (e.scope === 'all') {
      S().forEach(function (s, i) { s.u.forEach(function (u, j) { u.l.forEach(function (l, k) { out.push({ s: i, u: j, l: k, t: l[0], sn: s.ar }); }); }); });
    } else if (e.scope === 'lesson') {
      var s2 = S()[e.s]; if (!s2) return out;
      var l2 = s2.u[e.u] && s2.u[e.u].l[e.l];
      if (l2) out.push({ s: e.s, u: e.u, l: e.l, t: l2[0], sn: s2.ar });
    } else if (e.scope === 'subject') {
      var s3 = S()[e.s]; if (!s3) return out;
      s3.u.forEach(function (u, j) { u.l.forEach(function (l, k) { out.push({ s: e.s, u: j, l: k, t: l[0], sn: s3.ar }); }); });
    }
    return out;
  }
  function daysTo(e) { return Math.round((new Date(e.date + 'T00:00:00').getTime() - today0()) / dayMs()); }

  /* خطة اليوم: بنقسم دروس الامتحان على الأيام الباقية */
  function planFor(e) {
    var L = lessonsOf(e), d = daysTo(e);
    if (!L.length || d < 0) return { per: [], d: d, L: L, done: true };
    var days = Math.max(1, d);
    var per = Math.max(1, Math.ceil(L.length / days));
    var idx = 0;
    var doneMap = JS('yn_done', {});
    var todayList = L.slice(0, per).filter(function (x) { return !doneMap[x.s + '-' + x.u + '-' + x.l]; });
    return { per: todayList, d: d, L: L, perDay: per, done: false };
  }
  function todaysReview() {
    var out = [];
    exams().forEach(function (e) {
      var d = daysTo(e);
      if (d < 0) return;
      var p = planFor(e);
      p.per.slice(0, 3).forEach(function (x) { out.push({ e: e, x: x, d: d }); });
    });
    return out;
  }

  /* ===== شاشة المراجعات ===== */
  function reviews() {
    setNav('home');
    var list = exams().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    var h = '<div class="hero"><span class="back" onclick="YN.go(YN.home)">' + ic('back', 14) + ' الرئيسية</span><h1>المراجعات وجدول الامتحانات</h1><p style="margin:6px 0 0;font-size:12.5px;opacity:.8">ضيف امتحاناتك، والبرنامج يبنيلك خطة مراجعة كل يوم</p></div>';
    h += '<div class="box"><div class="bh"><b>امتحاناتك</b><span>' + list.length + '</span></div>';
    if (!list.length) h += '<p style="font-size:13px;color:var(--mut);text-align:center">مفيش امتحانات — ضيف أول واحد.</p>';
    list.forEach(function (e) {
      var d = daysTo(e), p = planFor(e);
      h += '<div class="lrow" style="align-items:flex-start"><i>' + ic('cal', 15) + '</i><div style="flex:1"><b>' + esc(e.t || 'امتحان') + '</b>' +
        '<small>' + fmt(e.date) + ' · ' + (d >= 0 ? 'باقي <bdi dir="ltr">' + d + '</bdi> يوم' : 'فات') + '</small>' +
        (d >= 0 && !p.done ? '<small style="display:block;margin-top:4px">خطة: <bdi dir="ltr">' + p.perDay + '</bdi> درس في اليوم · النهاردة <bdi dir="ltr">' + p.per.length + '</bdi></small>' : '') +
        '</div><button class="btn gh" style="width:auto;margin:0;padding:8px 10px;font-size:12px" onclick="YNX.delExam(\'' + e.id + '\')">' + ic('trash', 15) + '</button></div>';
      if (d >= 0 && p.per.length) {
        h += '<div style="margin:0 0 12px 0;padding:0 2px">' + p.per.map(function (x) {
          return '<div class="lrow" style="padding:9px 11px" onclick="YN.go(function(){YN.lesson(' + x.s + ',' + x.u + ',' + x.l + ')})"><i>' + ic('book', 14) + '</i><div><b style="font-size:13px">' + esc(x.t) + '</b><small>' + esc(x.sn) + '</small></div></div>';
        }).join('') + '</div>';
      }
    });
    h += '</div>';
    h += '<div class="card"><b style="font-size:14px">ضيف امتحان</b>' +
      '<label style="font-size:12px;color:var(--mut);display:block;margin:10px 0 4px">المادة</label>' +
      '<select id="ex_s" onchange="YNX.examSubjects()" style="width:100%;padding:12px;border-radius:12px;border:1px solid var(--bd);font-family:inherit;font-size:14px">' +
      '<option value="-1">كل المنهج (نص السنة)</option>' + S().map(function (s, i) { return '<option value="' + i + '">' + esc(s.ar || s.n) + '</option>'; }).join('') + '</select>' +
      '<label style="font-size:12px;color:var(--mut);display:block;margin:10px 0 4px">التاريخ</label>' +
      '<input id="ex_d" type="date" style="width:100%;padding:12px;border-radius:12px;border:1px solid var(--bd);font-family:inherit;font-size:14px">' +
      '<label style="font-size:12px;color:var(--mut);display:block;margin:10px 0 4px">المنهج المطلوب</label>' +
      '<select id="ex_l" style="width:100%;padding:12px;border-radius:12px;border:1px solid var(--bd);font-family:inherit;font-size:14px"><option value="">كل المادة</option></select>' +
      '<button class="btn" onclick="YNX.addExam()">' + ic('plus', 17) + ' ضيف الامتحان</button></div>';
    APP.innerHTML = h;
    examSubjects();
    window.scrollTo(0, 0);
  }
  function examSubjects() {
    var sel = $('ex_s'), l = $('ex_l'); if (!sel || !l) return;
    var i = parseInt(sel.value, 10);
    if (i < 0) { l.innerHTML = '<option value="">المنهج كله</option>'; l.disabled = true; return; }
    l.disabled = false;
    var s = S()[i], h = '<option value="">كل المادة</option>';
    s.u.forEach(function (u, j) { u.l.forEach(function (x, k) { h += '<option value="' + j + ',' + k + '">' + esc(x[0]) + '</option>'; }); });
    l.innerHTML = h;
  }
  function addExam() {
    var sv = parseInt(($('ex_s') || {}).value, 10), dv = ($('ex_d') || {}).value, lv = ($('ex_l') || {}).value;
    if (!dv) return toast('اختار التاريخ');
    var v = exams();
    var e = { id: 'e' + Date.now(), date: dv };
    if (sv < 0) { e.scope = 'all'; e.s = -1; e.t = 'نص السنة — المنهج كله'; }
    else {
      e.s = sv;
      if (lv) { var p = lv.split(','); e.scope = 'lesson'; e.u = +p[0]; e.l = +p[1]; e.t = S()[sv].u[e.u].l[e.l][0] + ' — ' + (S()[sv].ar || ''); }
      else { e.scope = 'subject'; e.t = (S()[sv].ar || 'امتحان') + ' — المادة كاملة'; }
    }
    v.push(e); saveExams(v); toast('اتضاف ✓'); reviews();
  }
  function delExam(id) {
    var v = exams().filter(function (e) { return e.id !== id; });
    saveExams(v); toast('اتشال'); reviews();
  }

  /* ===== كارت النهاردة على الرئيسية ===== */
  function todayCard() {
    var groups = {};
    var order = [];
    exams().forEach(function (e) {
      var d = daysTo(e); if (d < 0) return;
      var p = planFor(e);
      if (!p.per.length) return;
      var id = e.id;
      if (!groups[id]) { groups[id] = { e: e, d: d, items: [] }; order.push(id); }
      p.per.slice(0, 3).forEach(function (x) { groups[id].items.push(x); });
    });
    if (!order.length) {
      return '<div class="box" onclick="YN.go(YNX.reviews)"><div class="bh"><b>النهاردة تراجع إيه</b><span>ضيف جدول امتحاناتك ›</span></div>' +
        '<p style="font-size:13px;color:var(--mut);margin:0">مفيش امتحانات متسجلة — ضيف مواعيدك وهنبني لك خطة مراجعة يومية.</p></div>';
    }
    var h = '<div class="box" onclick="YN.go(YNX.reviews)"><div class="bh"><b>النهاردة تراجع إيه</b><span>خطة كاملة ›</span></div>';
    order.forEach(function (id) {
      var g = groups[id];
      h += '<div style="display:flex;align-items:center;gap:8px;margin:2px 2px 6px"><span style="font-size:12px;font-weight:800;color:var(--nv)">' + esc((g.e.t || 'امتحان').slice(0, 30)) + '</span>' +
        '<span style="font-size:11px;color:#8A6212;background:#FDF1D6;border-radius:8px;padding:2px 7px">باقي <bdi dir="ltr">' + g.d + '</bdi> يوم</span></div>';
      h += g.items.map(function (x) {
        return '<div class="lrow" style="padding:9px 11px" onclick="event.stopPropagation();YN.go(function(){YN.lesson(' + x.s + ',' + x.u + ',' + x.l + ')})"><i>' + ic('book', 14) + '</i><div><b style="font-size:13px">' + esc(x.t) + '</b><small>' + esc(x.sn) + '</small></div></div>';
      }).join('');
    });
    return h + '</div>';
  }
  function injectHome() {
    try {
      var anchor = document.querySelector('.resume');
      if (!anchor || document.getElementById('today_rev')) return;
      var d = document.createElement('div');
      d.id = 'today_rev';
      d.innerHTML = todayCard();
      anchor.parentNode.insertBefore(d, anchor.nextSibling);
    } catch (e) {}
  }

  window.YNX = window.YNX || {};
  window.YNX.reviews = reviews;
  window.YNX.addExam = addExam;
  window.YNX.delExam = delExam;
  window.YNX.examSubjects = examSubjects;
  window.YNX.todaysReview = todaysReview;

  YN.reviews = reviews;
  YN.examDate = reviews;
  YN.review = reviews;

  var oldHome = YN.home;
  YN.home = function () { oldHome.apply(null, arguments); setTimeout(injectHome, 40); };
  window.YN = YN;
  setTimeout(injectHome, 700);
  setTimeout(injectHome, 1600);
})();
