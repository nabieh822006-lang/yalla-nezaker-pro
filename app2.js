/* يلا نذاكر — الدخول، المجتمع، الألعاب، المعمل */
(function () {
  'use strict';
  var YN = window.YN || {};
  var $ = function (id) { return document.getElementById(id); };
  var APP = $('app');
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function LS(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function JS(k, d) { try { var v = JSON.parse(LS(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function toast(m) { var t = $('toast'); if (!t) return; t.textContent = m; t.className = 'on'; clearTimeout(toast._t); toast._t = setTimeout(function () { t.className = ''; }, 2100); }
  function ic(n, s) { s = s || 20; var d = { back: '<path d="M9 6l6 6-6 6"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', play: '<path d="M8 5l11 7-11 7z"/>', star: '<path d="M12 4l2.4 5 5.6.8-4 4 1 5.5-5-2.8-5 2.8 1-5.5-4-4 5.6-.8z"/>', trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3M10 20h4M12 13v7"/>', game: '<rect x="3" y="8" width="18" height="10" rx="5"/><path d="M8 13h3M9.5 11.5v3M15.5 12.5h.01M17.5 14.5h.01"/>', people: '<circle cx="9" cy="9" r="3"/><path d="M3 19a6 6 0 0 1 12 0"/><circle cx="17.5" cy="10" r="2.4"/><path d="M15 19a5 5 0 0 1 6.5-4"/>', lab: '<path d="M9 3h6v5l5 9a2 2 0 0 1-1.8 3H5.8A2 2 0 0 1 4 17l5-9z"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8v4l3 2"/>', share: '<circle cx="6" cy="12" r="2.5"/><circle cx="17" cy="6" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="M8.2 10.8l6.6-3.6M8.2 13.2l6.6 3.6"/>', user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>', mail: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3.8 7l8.2 6 8.2-6"/>', lock: '<rect x="5" y="10" width="14" height="10" rx="2.5"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/>', out: '<path d="M15 4h3.5A1.5 1.5 0 0 1 20 5.5v13A1.5 1.5 0 0 1 18.5 20H15"/><path d="M10 8l-4 4 4 4M6 12h9"/>' }[n] || ''; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; }

  /* ===== فايربيز ===== */
  var CFG = { apiKey: 'AIzaSyBU-yVhdMtaXyos7CqLsp30CWb3JODPIZI', authDomain: 'yalla-nezaker.firebaseapp.com', projectId: 'yalla-nezaker', storageBucket: 'yalla-nezaker.firebasestorage.app', messagingSenderId: '649053921597', appId: '1:649053921597:web:df5810c8f3fc1252f5e554' };
  var FB = { ok: false, auth: null, db: null, user: null };
  function fb() {
    try {
      if (!window.firebase || FB.auth) return FB.ok;
      if (!firebase.apps.length) firebase.initializeApp(CFG);
      FB.auth = firebase.auth(); FB.db = firebase.firestore(); FB.ok = true;
      FB.auth.onAuthStateChanged(function (u) {
        FB.user = u || null;
        if (u) { LS('yn_uid', u.uid); if (u.displayName) LS('yn_name', u.displayName); if (u.email) LS('yn_email', u.email); }
        else { LS('yn_uid', ''); }
        try { if (document.querySelector('[data-k="account"].on')) YN.account(); } catch (e) {}
      });
      return true;
    } catch (e) { return false; }
  }
  function logged() { return !!(FB.user || LS('yn_uid')); }
  function meName() { return LS('yn_name') || (FB.user && FB.user.displayName) || 'طالب'; }
  function meMail() { return LS('yn_email') || (FB.user && FB.user.email) || ''; }

  /* ===== الدخول ===== */
  function authScreen(mode) {
    mode = mode || 'login';
    var isUp = mode === 'up';
    APP.innerHTML = '<div class="hero" style="text-align:center;padding-top:26px"><div style="width:54px;height:54px;border-radius:16px;background:var(--gd);display:grid;place-items:center;margin:0 auto 10px;color:#3A2A05">' + ic('user', 26) + '</div>' +
      '<h1 style="margin:0">يلا نذاكر</h1><p style="margin:6px 0 0;font-size:13px;opacity:.8">اعمل حسابك في ثواني، ومجانا</p></div>' +
      '<div class="card">' +
      '<div class="two" style="margin-bottom:12px"><div class="card mini' + (!isUp ? ' gold' : '') + '" style="min-height:0;padding:11px;align-items:center;justify-content:center" onclick="YNX.auth(\'login\')"><b style="font-size:13.5px">تسجيل الدخول</b></div>' +
      '<div class="card mini' + (isUp ? ' gold' : '') + '" style="min-height:0;padding:11px;align-items:center;justify-content:center" onclick="YNX.auth(\'up\')"><b style="font-size:13.5px">حساب جديد</b></div></div>' +
      (isUp ? '<label style="font-size:12px;color:var(--mut)">الاسم</label><input id="a_name" placeholder="اسمك" style="width:100%;padding:12px;border-radius:12px;border:1px solid var(--bd);font-family:inherit;font-size:14px;margin:4px 0 10px">' : '') +
      '<label style="font-size:12px;color:var(--mut)">الإيميل</label><input id="a_mail" type="email" dir="ltr" placeholder="you@mail.com" style="width:100%;padding:12px;border-radius:12px;border:1px solid var(--bd);font-family:inherit;font-size:14px;margin:4px 0 10px">' +
      '<label style="font-size:12px;color:var(--mut)">كلمة السر</label><input id="a_pass" type="password" dir="ltr" placeholder="••••••••" style="width:100%;padding:12px;border-radius:12px;border:1px solid var(--bd);font-family:inherit;font-size:14px;margin:4px 0 4px">' +
      '<div id="a_msg" style="font-size:12.5px;color:#C0392B;min-height:18px;margin-top:6px"></div>' +
      '<button class="btn" onclick="YNX.submit(\'' + mode + '\')">' + (isUp ? 'أنشئ حسابي' : 'دخول') + '</button>' +
      '<button class="btn gh" onclick="YNX.google()">الدخول بحساب جوجل</button>' +
      '<button class="btn gh" onclick="YN.go(YN.home)">أكمل كضيف</button>' +
      '</div>';
    window.scrollTo(0, 0);
  }
  function submit(mode) {
    var mail = ($('a_mail') || {}).value || '', pass = ($('a_pass') || {}).value || '', nm = ($('a_name') || {}).value || '';
    var m = $('a_msg');
    function bad(t) { if (m) m.textContent = t; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) return bad('اكتب إيميل صح');
    if (pass.length < 6) return bad('كلمة السر ٦ حروف على الأقل');
    if (mode === 'up' && !nm.trim()) return bad('اكتب اسمك');
    if (!fb()) return bad('محتاج نت عشان تعمل حساب');
    bad('لحظة…');
    var p = mode === 'up' ? FB.auth.createUserWithEmailAndPassword(mail, pass) : FB.auth.signInWithEmailAndPassword(mail, pass);
    p.then(function (c) {
      var u = c.user;
      if (mode === 'up' && nm.trim()) u.updateProfile({ displayName: nm.trim() });
      LS('yn_name', nm.trim() || meName()); LS('yn_email', mail);
      saveUser(u.uid, nm.trim() || mail.split('@')[0], mail, 'email');
      toast('أهلاً بيك ✓'); YN.account();
    }).catch(function (e) {
      var c = (e && e.code) || '';
      bad(c === 'auth/email-already-in-use' ? 'الإيميل ده معمول بيه حساب قبل كده' :
        c === 'auth/wrong-password' || c === 'auth/invalid-credential' ? 'كلمة السر غلط' :
          c === 'auth/user-not-found' ? 'مفيش حساب بالإيميل ده' :
            c === 'auth/weak-password' ? 'كلمة السر ضعيفة' : 'مش قادر أدخل: ' + c);
    });
  }
  function google() {
    if (!fb()) return toast('محتاج نت');
    var pr = new firebase.auth.GoogleAuthProvider();
    FB.auth.signInWithPopup(pr).then(function (c) {
      var u = c.user;
      LS('yn_name', u.displayName || ''); LS('yn_email', u.email || '');
      saveUser(u.uid, u.displayName || '', u.email || '', 'google');
      toast('أهلاً بيك ✓'); YN.account();
    }).catch(function (e) { toast('مش قادر أدخل بجوجل: ' + ((e && e.code) || '')); });
  }
  function saveUser(uid, nm, mail, prov) {
    try {
      FB.db.collection('users').doc(uid).set({ name: nm, email: mail, provider: prov, lastSeen: Date.now(), updatedAt: Date.now() }, { merge: true }).catch(function () {});
      pushBoard(nm);
    } catch (e) {}
  }
  function logout() {
    try { FB.auth && FB.auth.signOut(); } catch (e) {}
    LS('yn_uid', ''); toast('خرجت من الحساب'); YN.account();
  }

  /* ===== لوحة المتصدرين ===== */
  function myXP() { return JS('yn_xp', 0); }
  function addXP(n) { var x = myXP() + n; LS('yn_xp', JSON.stringify(x)); pushBoard(meName()); return x; }
  function pushBoard(nm) {
    if (!fb() || !FB.user) return;
    try { FB.db.collection('board').doc(FB.user.uid).set({ name: nm || meName(), xp: myXP(), at: Date.now() }, { merge: true }).catch(function () {}); } catch (e) {}
  }
  function community() {
    setNav('community');
    var local = [{ name: meName(), xp: myXP(), me: 1 }];
    APP.innerHTML = '<div class="top"><div class="hello"><span>المجتمع</span><span class="chip">' + (logged() ? 'مسجل ✓' : 'ضيف') + '</span></div><h1>بذاكر مع مين؟</h1></div>' +
      '<div class="card" style="margin-bottom:12px"><div style="display:flex;align-items:center;gap:10px"><span style="width:34px;height:34px;border-radius:11px;background:var(--gd);display:grid;place-items:center;color:#3A2A05">' + ic('trophy', 18) + '</span>' +
      '<div style="flex:1"><b style="font-size:14px">نقطتك</b><small style="color:var(--mut);font-size:11.5px;display:block">كل امتحان بيزود نقطك</small></div><b style="font-size:20px;color:var(--nv)" dir="ltr">' + myXP() + '</b></div></div>' +
      '<div class="box"><div class="bh"><b>المتصدرين</b><span id="lb_state">بيحمّل…</span></div><div id="lb"></div></div>' +
      '<div class="box"><div class="bh"><b>تحدى صديقك</b><span>ابعتله نقطك</span></div>' +
      '<p style="font-size:13px;color:var(--mut);line-height:1.7;margin:0 0 10px">ابعت التحدي لصاحبك، وهو يحاول يعدي نقطك.</p>' +
      '<button class="btn gold" onclick="YNX.share()">' + ic('share', 17) + ' ابعت التحدي</button></div>';
    renderLB(local);
    if (fb() && FB.db) {
      FB.db.collection('board').orderBy('xp', 'desc').limit(20).get().then(function (s) {
        var rows = [];
        s.forEach(function (d) { var v = d.data() || {}; rows.push({ name: v.name || 'طالب', xp: v.xp || 0, me: FB.user && d.id === FB.user.uid ? 1 : 0 }); });
        if (!rows.length) rows = local;
        renderLB(rows);
        var st = $('lb_state'); if (st) st.textContent = rows.length + ' طالب';
      }).catch(function () {
        var st = $('lb_state'); if (st) st.textContent = 'محلي';
      });
    } else { var st = $('lb_state'); if (st) st.textContent = 'محلي'; }
    window.scrollTo(0, 0);
  }
  function renderLB(rows) {
    var box = $('lb'); if (!box) return;
    box.innerHTML = rows.map(function (r, i) {
      return '<div class="row" style="' + (r.me ? 'border-color:var(--gd);background:#FFFBEF' : '') + '"><i>' + (i + 1) + '</i><div><b>' + esc(r.name) + (r.me ? ' (انت)' : '') + '</b><small>' + r.xp + ' نقطة</small></div>' +
        (i < 3 ? '<span style="color:#F5B942">' + ic('star', 16) + '</span>' : '') + '</div>';
    }).join('');
  }
  function share() {
    var t = 'أنا وصلت ' + myXP() + ' نقطة في «يلا نذاكر» — تقدر تعدّيها؟ ' + location.origin + location.pathname;
    if (navigator.share) { navigator.share({ text: t }).catch(function () {}); return; }
    try { navigator.clipboard.writeText(t); toast('اتنسخ — ابعته لصاحبك'); } catch (e) { toast(t); }
  }

  /* ===== الألعاب ===== */
  function games() {
    setNav('home');
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YN.go(YN.home)">' + ic('back', 14) + ' الرئيسية</span><h1>ألعاب المذاكرة</h1><p style="margin:6px 0 0;font-size:12.5px;opacity:.8">ذاكر باللعب ونافس نفسك</p></div>' +
      '<div class="card" style="background:linear-gradient(120deg,#0A2440,#123A5E);color:#fff;margin-bottom:12px" onclick="YN.go(YNX.kingdom)">' +
      '<div style="display:flex;align-items:center;gap:10px"><span style="width:38px;height:38px;border-radius:12px;background:rgba(255,255,255,.15);display:grid;place-items:center">' + ic('trophy', 20) + '</span>' +
      '<div style="flex:1"><b style="font-size:15px">مملكة المذاكرة</b><small style="display:block;opacity:.8;font-size:12px">افتح ممالك المواد واحتلها درس ورا درس</small></div>' + ic('back', 16) + '</div></div>' +
      '<div class="grid2">' +
      tileG('clock', 'تحدي اليوم', '٦٠ ثانية وأسئلة عشوائية', 'YNX.sprint') +
      tileG('game', 'ألعاب من دروسك', 'اختار درس والعب عليه', 'YN.go(YN.subjects)') +
      tileG('people', 'تحدى أصدقائك', 'ابعت نقطك واتحداهم', 'YNX.share') +
      tileG('star', 'إنجازاتي', 'شوف اللي كسبته', 'YN.go(YN.stats)') +
      '</div>' +
      '<div class="box" style="margin-top:12px"><div class="bh"><b>أعلى نتيجة</b><span>تحدي اليوم</span></div>' +
      '<div style="display:flex;align-items:center;gap:10px"><b style="font-size:26px;color:var(--nv)" dir="ltr">' + (JS('yn_best', 0)) + '</b><small style="color:var(--mut);font-size:12px">سؤال صح في ٦٠ ثانية</small></div></div>';
    window.scrollTo(0, 0);
  }
  function tileG(icon, t, s, expr) { return '<div class="tile" onclick="' + expr + '"><i>' + ic(icon, 18) + '</i><b>' + t + '</b><small>' + s + '</small></div>'; }
  function kingdom() {
    setNav('home');
    var d = JS('yn_done', {});
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YN.go(YN.games)">' + ic('back', 14) + ' الألعاب</span><h1>مملكة المذاكرة</h1></div>' +
      (window.S || []).map(function (s, i) {
        var n = 0, dn = 0;
        s.u.forEach(function (u, j) { u.l.forEach(function (l, k) { n++; if (d[i + '-' + j + '-' + k]) dn++; }); });
        var p = n ? Math.round(dn / n * 100) : 0;
        return '<div class="lrow" onclick="YN.go(function(){YN.subject(' + i + ')})"><i>' + (p === 100 ? ic('check', 15) : p + '%') + '</i><div><b>' + esc(s.ar || s.n) + '</b><small>' + dn + ' من ' + n + ' درس</small>' +
          '<div class="bar" style="margin-top:6px"><i style="width:' + p + '%"></i></div></div></div>';
      }).join('');
    window.scrollTo(0, 0);
  }
  var SP = null;
  function sprint() {
    var all = [];
    (window.S || []).forEach(function (s, i) { s.u.forEach(function (u, j) { u.l.forEach(function (l, k) { (l[2] || []).forEach(function (q) { all.push(q); }); }); }); });
    if (!all.length) return toast('مفيش أسئلة');
    SP = { all: all, i: 0, right: 0, left: 60, id: null };
    SP.list = shuffle(all).slice(0, 60);
    sprintQ();
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function sprintQ() {
    if (!SP || SP.i >= SP.list.length) return sprintEnd();
    var q = SP.list[SP.i], opts = shuffle([q[1], q[2], q[3]].filter(Boolean));
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YNX.stopSprint()">' + ic('back', 14) + ' خروج</span><h1>تحدي اليوم</h1></div>' +
      '<div style="display:flex;justify-content:space-between;font-size:13px;color:var(--mut);margin-bottom:8px"><span>' + SP.right + ' صح</span><span id="sp_t" dir="ltr">' + SP.left + 's</span></div>' +
      '<div class="qtext" dir="auto">' + esc(q[0]) + '</div>' +
      opts.map(function (o) { return '<div class="opt" onclick="YNX.spPick(this,\'' + esc(o).replace(/'/g, '') + '\')"><span dir="auto">' + esc(o) + '</span></div>'; }).join('');
    if (!SP.id) SP.id = setInterval(function () {
      if (!SP) return;
      SP.left--;
      var t = $('sp_t'); if (t) t.textContent = SP.left + 's';
      if (SP.left <= 0) sprintEnd();
    }, 1000);
    window.scrollTo(0, 0);
  }
  function spPick(el, v) {
    if (!SP || SP.lock) return;
    SP.lock = 1;
    var q = SP.list[SP.i];
    if (v === q[1]) { SP.right++; el.className = 'opt ok'; } else { el.className = 'opt no'; }
    setTimeout(function () { SP.lock = 0; SP.i++; sprintQ(); }, 260);
  }
  function sprintEnd() {
    if (!SP) return;
    clearInterval(SP.id);
    var best = JS('yn_best', 0), r = SP.right;
    if (r > best) LS('yn_best', JSON.stringify(r));
    addXP(r);
    var old = SP; SP = null;
    APP.innerHTML = '<div class="hero"><h1>خلص الوقت</h1></div>' +
      '<div class="card" style="text-align:center;padding:26px"><div style="font-size:46px;font-weight:800;color:var(--nv)" dir="ltr">' + r + '</div><p style="color:var(--mut);font-size:13.5px">سؤال صح · +' + r + ' نقطة</p></div>' +
      '<button class="btn" onclick="YN.go(YNX.sprint)">العب تاني</button><button class="btn gh" onclick="YN.go(YN.games)">الألعاب</button>';
  }
  function stopSprint() { if (SP) { clearInterval(SP.id); SP = null; } YN.games(); }

  /* ===== المعمل ===== */
  function lab() {
    setNav('home');
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YN.go(YN.home)">' + ic('back', 14) + ' الرئيسية</span><h1>المعمل</h1><p style="margin:6px 0 0;font-size:12.5px;opacity:.8">جرّب بإيدك: اسأل، استبعد، واعرف ليه</p></div>' +
      '<div class="grid2">' +
      tileG('lab', 'افهم سؤال', 'نشيل اختيار غلط ونفسّر', 'YNX.labPick') +
      tileG('star', 'بطاقة درس', 'ملخص الدرس في كارت', 'YN.go(YN.cardsPick)') +
      tileG('clock', 'معمل التركيز', '٢٥ دقيقة بلا مشتتات', 'YN.go(YN.focus)') +
      tileG('check', 'اختبر فهمك', 'أسئلة من كل المنهج', 'YN.go(YN.examPick)') +
      '</div>' +
      '<div class="box" style="margin-top:12px"><div class="bh"><b>دقة إجاباتك في المعمل</b><span>' + (JS('yn_lab_n', 0)) + ' سؤال</span></div>' +
      '<div class="bar"><i style="width:' + (JS('yn_lab_n', 0) ? Math.round(JS('yn_lab_ok', 0) / JS('yn_lab_n', 0) * 100) : 0) + '%"></i></div></div>';
    window.scrollTo(0, 0);
  }
  function labPick() {
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YN.go(YN.lab)">' + ic('back', 14) + ' المعمل</span><h1>اختار مادة</h1></div>' +
      '<div class="subs">' + (window.S || []).map(function (s, i) {
        return '<div class="sub" onclick="YN.go(function(){YNX.labQ(' + i + ')})"><b>' + esc(s.ar || s.n) + '</b><small>أسئلة بشرح</small></div>';
      }).join('') + '</div>';
  }
  var LQ = null;
  function labQ(si) {
    var all = [];
    (window.S || [])[si].u.forEach(function (u, j) { u.l.forEach(function (l, k) { (l[2] || []).forEach(function (q) { all.push({ q: q, ref: l[0] }); }); }); });
    if (!all.length) return toast('مفيش أسئلة');
    LQ = { all: all, i: 0, cur: null, hint: 0 };
    labNext();
  }
  function labNext() {
    if (!LQ) return;
    LQ.cur = LQ.all[Math.floor(Math.random() * LQ.all.length)];
    LQ.hint = 0;
    var q = LQ.cur.q, opts = shuffle([q[1], q[2], q[3]].filter(Boolean));
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YN.go(YN.lab)">' + ic('back', 14) + ' المعمل</span><h1>' + esc(LQ.cur.ref) + '</h1></div>' +
      '<div class="qtext" dir="auto">' + esc(q[0]) + '</div>' +
      opts.map(function (o, i) { return '<div class="opt" data-v="' + esc(o) + '" onclick="YNX.labAns(this)"><span dir="auto">' + esc(o) + '</span></div>'; }).join('') +
      '<button class="btn gh" onclick="YNX.labHint()">شيل اختيار غلط</button><div id="lab_x" style="margin-top:10px"></div>';
  }
  function labHint() {
    var opts = Array.prototype.slice.call(document.querySelectorAll('.opt')).filter(function (o) { return o.className.indexOf('no') < 0; });
    var wrong = opts.filter(function (o) { return o.getAttribute('data-v') !== LQ.cur.q[1] && !o.getAttribute('data-cut'); });
    if (!wrong.length) return toast('مفيش اختيارات تانية');
    var pick = wrong[Math.floor(Math.random() * wrong.length)];
    pick.setAttribute('data-cut', '1'); pick.style.opacity = '.35'; pick.style.textDecoration = 'line-through';
    toast('شيلنا اختيار غلط — جرّب');
  }
  function labAns(el) {
    if (el.getAttribute('data-done')) return;
    var v = el.getAttribute('data-v'), q = LQ.cur.q, ok = v === q[1];
    Array.prototype.forEach.call(document.querySelectorAll('.opt'), function (o) {
      o.setAttribute('data-done', '1');
      if (o.getAttribute('data-v') === q[1]) o.className = 'opt ok';
      else if (o === el) o.className = 'opt no';
    });
    LS('yn_lab_n', JSON.stringify(JS('yn_lab_n', 0) + 1));
    if (ok) LS('yn_lab_ok', JSON.stringify(JS('yn_lab_ok', 0) + 1));
    if (ok) addXP(2);
    var x = $('lab_x');
    if (x) x.innerHTML = '<div class="card" style="border-color:' + (ok ? '#BBD9BF' : '#F2C9C2') + ';background:' + (ok ? '#F2FAF3' : '#FDF0EE') + '">' +
      '<b style="font-size:14px;color:' + (ok ? 'var(--ok)' : 'var(--bad)') + '">' + (ok ? 'صح ✓' : 'الإجابة الصح: ' + esc(q[1])) + '</b>' +
      '<p style="font-size:13px;color:var(--mut);line-height:1.8;margin:8px 0 0">السؤال من درس «' + esc(LQ.cur.ref) + '». لو مش فاهمه، افتح الدرس واقرأ الملخص.</p>' +
      '<button class="btn" onclick="YNX.labNext()">السؤال اللي بعده</button></div>';
  }

  /* ===== شبكة التنقل ===== */
  function setNav(k) {
    Array.prototype.forEach.call(document.querySelectorAll('.nav a'), function (a) {
      a.className = a.getAttribute('data-k') === k ? 'on' : '';
    });
  }

  window.YNX = {
    auth: authScreen, submit: submit, google: google, logout: logout,
    community: community, share: share, games: games, kingdom: kingdom,
    sprint: sprint, spPick: spPick, stopSprint: stopSprint,
    lab: lab, labPick: labPick, labQ: labQ, labHint: labHint, labAns: labAns, labNext: labNext,
    addXP: addXP, xp: myXP, logged: logged, meName: meName, meMail: meMail, fb: fb
  };

  /* نربط الدوال الجديدة مكان «قريبًا» */
  YN.community = community; YN.games = games; YN.lab = lab;
  YN.rank = community; YN.pay = function () { YN.account(); };
  window.YN = YN;


  /* ===== حسابي بالدخول الحقيقي ===== */
  function account2() {
    setNav('account');
    var on = logged(), nm = meName(), mail = meMail();
    var L = (nm || '?').trim().charAt(0).toUpperCase();
    APP.innerHTML = '<div class="acc-hero"><div class="av">' + esc(L) + '</div><b>' + esc(nm) + '</b><br>' +
      '<span>' + ic('mail', 13) + ' ' + (mail ? '<bdi dir="ltr">' + esc(mail) + '</bdi>' : 'حساب ضيف — مش مربوط بإيميل') + '</span></div>' +
      (on ? '' : '<div class="card" style="margin-bottom:12px"><b style="font-size:14px">سجّل دخولك</b><p style="font-size:12.5px;color:var(--mut);line-height:1.7;margin:6px 0 0">بتسجيل الدخول، تقدمك ونقطك بيتحفظوا على حسابك وتظهر في المتصدرين.</p>' +
        '<button class="btn" onclick="YN.go(function(){YNX.auth(\'login\')})">تسجيل الدخول</button>' +
        '<button class="btn gh" onclick="YN.go(function(){YNX.auth(\'up\')})">حساب جديد</button></div>') +
      '<div class="two"><div class="card mini" onclick="YN.go(YN.editName)"><i>' + ic('user', 18) + '</i><b>تعديل الاسم</b><small>الاسم اللي بيظهر</small></div>' +
      '<div class="card mini gold" onclick="YN.go(YN.stats)"><i>' + ic('star', 18) + '</i><b>إنجازاتي</b><small>' + myXP() + ' نقطة</small></div></div>' +
      '<h2 class="h">عن التطبيق</h2>' +
      '<div class="row" onclick="YN.go(YN.soon)"><i>' + ic('star', 17) + '</i><div><b>الباقات والاشتراك</b><small>الترم والمسة — كل المميزات</small></div></div>' +
      '<div class="row" onclick="YN.go(YN.privacy)"><i>' + ic('user', 17) + '</i><div><b>سياسة الخصوصية</b><small>كيف نتعامل مع بياناتك</small></div></div>' +
      '<div class="row" onclick="YN.go(YN.about)"><i>' + ic('star', 17) + '</i><div><b>عن التطبيق</b><small>يلا نذاكر — رفيقك في المذاكرة</small></div></div>' +
      (on ? '<button class="btn gh" onclick="YNX.logout()">' + ic('out', 18) + ' تسجيل الخروج</button>' : '');
    window.scrollTo(0, 0);
  }
  YN.account = account2;

  /* ===== شاشات الذكاء الاصطناعي: التدفق كامل + سبب واضح ===== */
  function aiScreen(kind) {
    var cfg = {
      assistant: ['المساعد الذكي', 'اسأل أي حاجة عن درسك', 'اكتب سؤالك… مثلاً: «اشرحلي الفرق بين النسبة والتناسب»'],
      explain: ['الشرح والفهم', 'اشرح الدرس بطريقتك', 'الصق جزء من الدرس أو اكتب اسمه'],
      summary: ['التلخيص والملازم', 'لخّص درسك في نقاط', 'اختار درس وهنجهزلك ملخص'],
      studio: ['استوديو المنهج', 'اتفرج واسمع درسك', 'اختار درس'],
      course: ['الدورات', 'كورسات خطوة بخطوة', 'اختار مادة'],
      voice: ['الملخص الصوتي', 'اسمع درسك', 'اختار درس'],
      mind: ['الخريطة الذهنية', 'حوّل الدرس لخريطة', 'اختار درس']
    }[kind] || ['قسم', '', ''];
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YN.go(YN.home)">' + ic('back', 14) + ' الرئيسية</span><h1>' + cfg[0] + '</h1><p style="margin:6px 0 0;font-size:12.5px;opacity:.8">' + cfg[1] + '</p></div>' +
      '<div class="card"><label style="font-size:12px;color:var(--mut)">' + cfg[2] + '</label>' +
      '<textarea style="width:100%;min-height:96px;margin-top:6px;padding:12px;border-radius:12px;border:1px solid var(--bd);font-family:inherit;font-size:14px"></textarea>' +
      '<button class="btn" onclick="YN.go(YNX.needKey)">شغّل</button></div>' +
      '<div class="card" style="margin-top:12px;border-color:#F3E2BC;background:#FFFBEF"><b style="font-size:14px">محتاج مفتاح خدمة ذكاء اصطناعي</b>' +
      '<p style="font-size:13px;color:#7A5A18;line-height:1.8;margin:8px 0 0">الشاشة والتدفق جاهزين، وناقص بس مفتاح خدمة (زي OpenAI أو Gemini) عشان الردود تتولد فعلاً. من غير المفتاح مفيش رد حقيقي، عشان كده مش هنشغّله بمحتوى وهمي.</p></div>';
    window.scrollTo(0, 0);
  }
  function needKey() { toast('ناقص مفتاح خدمة الذكاء الاصطناعي — مستني موافقة جو'); }
  YN.assistant = function () { aiScreen('assistant'); };
  YN.videos = function () { aiScreen('studio'); };
  YN.aiScreen = aiScreen;
  window.YNX.needKey = needKey;

  /* نضيف نقط للامتحانات */
  var oldResult = null;
  setTimeout(function () { fb(); }, 300);
})();
