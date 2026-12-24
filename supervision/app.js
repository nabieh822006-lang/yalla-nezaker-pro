/* يلا نذاكر — المزامنة + لوحات ولي الأمر والمدرس والإدارة */
(function () {
  var YN = window.YN || {};
  var APP = document.getElementById('app');
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function LS(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function JS(k, d) { try { var v = JSON.parse(LS(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function toast(m) { var t = document.getElementById('toast'); if (!t) return; t.textContent = m; t.className = 'on'; clearTimeout(toast._t); toast._t = setTimeout(function () { t.className = ''; }, 2200); }
  function ic(n, s) { s = s || 20; var d = { back: '<path d="M9 6l6 6-6 6"/>', user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>', lock: '<rect x="5" y="10" width="14" height="10" rx="2.5"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/>', warn: '<path d="M12 4 21 19H3z"/><path d="M12 10v4M12 17h.01"/>', people: '<circle cx="9" cy="9" r="3"/><path d="M3 19a6 6 0 0 1 12 0"/><circle cx="17.5" cy="10" r="2.4"/><path d="M15 19a5 5 0 0 1 6.5-4"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>' }[n] || ''; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; }

  var FBCFG = { apiKey: 'AIzaSyBU-yVhdMtaXyos7CqLsp30CWb3JODPIZI', authDomain: 'yalla-nezaker.firebaseapp.com', projectId: 'yalla-nezaker', storageBucket: 'yalla-nezaker.firebasestorage.app', messagingSenderId: '649053921597', appId: '1:649053921597:web:df5810c8f3fc1252f5e554' };
  var API = { db: null };
  /* إيميلات الإدارة — ضيف إيميل البرنامج هنا لما يوصل */
  var ADMIN_EMAILS = ['yousefsayed1422011@gmail.com', 'yalla.nezaker.app@gmail.com'];
  function myEmail() { try { return ((firebase.auth().currentUser || {}).email || LS('yn_email') || '').toLowerCase(); } catch (e) { return (LS('yn_email') || '').toLowerCase(); } }
  function isAdminEmail() { var e = myEmail(); return !!e && ADMIN_EMAILS.indexOf(e) >= 0; }
  function db() {
    if (API.db) return API.db;
    try { if (!window.firebase) return null; if (!firebase.apps.length) firebase.initializeApp(FBCFG); API.db = firebase.firestore(); return API.db; } catch (e) { return null; }
  }
  function uid() { return LS('yn_uid') || ''; }
  function myRole() { return LS('yn_role') || ''; }

  /* ===== المزامنة ===== */
  var lastSig = '';
  function sig() { return [LS('yn_done') || '', LS('yn_xp') || '', LS('yn_scores') || ''].join('|'); }
  function legacy6(u) { var h = 0, s = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', o = ''; for (var i = 0; i < u.length; i++) h = (h * 31 + u.charCodeAt(i)) % 99991; for (var k = 0; k < 6; k++) { h = (h * 7 + 13) % 99991; o += s[h % s.length]; } return o; }
  function rnd6() { var a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', o = ''; for (var i = 0; i < 6; i++) o += a[Math.floor(Math.random() * a.length)]; return o; }
  function syncNow(force) {
    var d = db(), u = uid(); if (!d || !u) return;
    if (!force && sig() === lastSig) { d.doc('presence/' + u).set({ at: Date.now() }, { merge: true }).catch(function () { }); return; }
    lastSig = sig();
    d.doc('users/' + u).get().then(function (snap) {
      if (!snap.exists) {
        var pc0 = rnd6();
        return d.doc('users/' + u).set({ name: LS('yn_name') || 'طالب', email: LS('yn_email') || '', role: 'student', parentCode: pc0, createdAt: Date.now() }, { merge: true }).then(function () { return d.doc('parentCodes/' + pc0).set({ uid: u, at: Date.now() }, { merge: true }); });
      }
      var dt = snap.data() || {}, r = dt.role; if (r) LS('yn_role', r);
      if (isAdminEmail() && r !== 'admin') { LS('yn_role', 'admin'); return d.doc('users/' + u).set({ role: 'admin' }, { merge: true }); }
      if (!dt.parentCode) { var pc = legacy6(u); return d.doc('users/' + u).set({ parentCode: pc }, { merge: true }).then(function () { return d.doc('parentCodes/' + pc).set({ uid: u, at: Date.now() }, { merge: true }); }); }
      return d.doc('parentCodes/' + dt.parentCode).set({ uid: u, at: Date.now() }, { merge: true });
    }).catch(function () { });
    d.doc('progress/' + u).set({ done: JS('yn_done', {}), xp: +LS('yn_xp') || 0, updatedAt: Date.now() }, { merge: true }).catch(function () { });
    var sc = JS('yn_scores', {});
    Object.keys(sc).forEach(function (k) {
      var id = String(k).replace(/[^0-9a-zA-Z_-]/g, '_');
      d.doc('results/' + u + '/items/' + id).set({ key: k, score: sc[k], at: Date.now(), wrong: (JS('yn_wrong', {})[k] || []).slice(0, 12) }, { merge: true }).catch(function () { });
    });
    d.doc('presence/' + u).set({ at: Date.now(), name: LS('yn_name') || 'طالب' }, { merge: true }).catch(function () { });
  }
  function startSync() { setInterval(function () { try { syncNow(false); } catch (e) { } }, 20000); setTimeout(function () { try { syncNow(true); } catch (e) { } }, 2500); }

  /* ===== أدوات عرض ===== */
  function bar(p) { p = Math.max(0, Math.min(100, p | 0)); return '<div style="height:9px;background:#EDF1F6;border-radius:9px;overflow:hidden;margin-top:6px"><div style="height:100%;width:' + p + '%;background:linear-gradient(90deg,#0A2440,#1E4B78)"></div></div>'; }
  function stat(t, v) { return '<div class="tile"><b style="font-size:19px;color:var(--nv)">' + esc(v) + '</b><small>' + esc(t) + '</small></div>'; }
  function roleAr(r) { return ({ student: 'طالب', teacher: 'مدرس', parent: 'ولي أمر', admin: 'إدارة' })[r] || 'طالب'; }
  function gate(msg) { return '<div class="card" style="text-align:center;padding:26px"><div style="color:#B23">' + ic('lock', 26) + '</div><b style="display:block;font-size:14px;margin-top:8px">' + esc(msg) + '</b></div>'; }


  /* ===== دخول بالكود (مدرس / إدارة / ولي أمر) ===== */
  function genCode() { var a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', o = ''; for (var i = 0; i < 6; i++) o += a[Math.floor(Math.random() * a.length)]; return o; }
  function anon() {
    return new Promise(function (res, rej) {
      try {
        if (!window.firebase) return rej(new Error('محتاج اتصال'));
        if (!firebase.apps.length) firebase.initializeApp(FBCFG);
        var au = firebase.auth();
        if (au.currentUser) return res(au.currentUser);
        au.signInAnonymously().then(function (c) { LS('yn_uid', c.user.uid); res(c.user); }).catch(function (e) { rej(e); });
      } catch (e) { rej(e); }
    });
  }
  function codeLogin() {
    var h = '<div class="hero"><span class="back" onclick="YN.go(YN.home)">' + ic('back', 14) + ' الرئيسية</span><h1>دخول بكود</h1></div>' +
      '<div class="card"><b style="font-size:14px">ادخل الكود</b><p style="font-size:12.5px;color:var(--mut);line-height:1.8;margin:8px 0 10px">كود المدرس أو الإدارة من ٦ حروف. ولي الأمر يدخل كود ابنه من نفس المكان.</p>' +
      '<input id="acode" maxlength="6" dir="ltr" style="width:100%;padding:13px;border-radius:12px;border:1px solid var(--bd);font-family:inherit;font-size:18px;letter-spacing:6px;text-align:center;text-transform:uppercase">' +
      '<button class="btn" onclick="YNP.useCode()">دخول</button><div id="aerr" style="font-size:12.5px;color:#B23;margin-top:8px"></div></div>';
    APP.innerHTML = h; window.scrollTo(0, 0);
  }
  function useCode() {
    var v = ((document.getElementById('acode') || {}).value || '').trim().toUpperCase();
    var e = document.getElementById('aerr'); var d = db();
    if (v.length !== 6) { if (e) e.textContent = 'الكود ٦ حروف بالظبط'; return; }
    if (!d) { if (e) e.textContent = 'محتاج اتصال بالإنترنت'; return; }
    if (e) e.textContent = 'بنتحقق…';
    d.doc('accessCodes/' + v).get().then(function (s) {
      if (s.exists && s.data().active === false) throw new Error('الكود ملغي — كلّم الإدارة');
      if (s.exists) {
        var x = s.data() || {};
        if (x.role === 'teacher') {
          return anon().then(function (u) { return d.doc('teachers/' + u.uid).set({ code: v, subject: x.subject || '', name: x.name || '' }, { merge: true }).then(function () { LS('yn_role', 'teacher'); LS('yn_code', v); LS('yn_subject', x.subject || ''); teacher(); }); });
        }
        if (x.role === 'admin') {
          return anon().then(function (u) { return d.doc('admins/' + u.uid).set({ code: v }, { merge: true }).then(function () { LS('yn_role', 'admin'); LS('yn_code', v); admin(); }); });
        }
      }
      return d.doc('parentCodes/' + v).get().then(function (p) {
        if (!p.exists) throw new Error('الكود مش موجود');
        LS('yn_parent_child', p.data().uid); LS('yn_role', 'parent'); parent();
      });
    }).catch(function (err) { if (e) e.textContent = err.message || 'مش قادر أتحقق من الكود'; });
  }

  /* توجيه تلقائي حسب الدور بعد جوجل */
  var lastRole = '';

  /* ===== لوحة الإشراف: نقطة البداية ===== */
  function landing() {
    APP.innerHTML = '<div class="hero"><h1>لوحة الإشراف</h1>' +
      '<p style="margin:6px 0 0;font-size:12.5px;opacity:.85">يلا نذاكر — ولي الأمر والمدرس والإدارة</p></div>' +
      '<div class="grid2">' +
      '<div class="card" onclick="YN.go(YNP.parent)"><i>' + ic('people', 20) + '</i><b style="display:block;font-size:14px;margin-top:8px">ولي الأمر</b><small style="color:var(--mut);font-size:11.5px">كود الابن + التقرير</small></div>' +
      '<div class="card" onclick="YN.go(YNP.teacher)"><i>' + ic('check', 20) + '</i><b style="display:block;font-size:14px;margin-top:8px">المدرس</b><small style="color:var(--mut);font-size:11.5px">مادتك وطلبتك</small></div>' +
      '<div class="card" onclick="YN.go(YNP.admin)"><i>' + ic('gear', 20) + '</i><b style="display:block;font-size:14px;margin-top:8px">الإدارة</b><small style="color:var(--mut);font-size:11.5px">الطلبة والحظر</small></div>' +
      '<div class="card" onclick="YN.go(YNP.codeLogin)"><i>' + ic('lock', 20) + '</i><b style="display:block;font-size:14px;margin-top:8px">دخول بكود</b><small style="color:var(--mut);font-size:11.5px">مدرس أو إدارة أو ولي أمر</small></div>' +
      '</div>' +
      '<div class="card" style="margin-top:12px"><b style="font-size:13px">الدخول بجوجل</b>' +
      '<p style="font-size:12px;color:var(--mut);line-height:1.7;margin:6px 0 10px">الإدارة تدخل بإيميل الإدارة، والمدرس بإيميله بعد ما الإدارة تضيفه.</p>' +
      '<button class="btn" onclick="YNP.glogin()">دخول بجوجل</button></div>';
    window.scrollTo(0, 0);
  }

  function routeByRole() {
    var r = LS('yn_role') || ''; if (!r || r === lastRole) return; lastRole = r;
    if (r === 'admin') { try { admin(); } catch (e) { } }
    else if (r === 'teacher') { try { teacher(); } catch (e) { } }
  }

  /* إدارة أكواد المدرسين */
  function codes() {
    var d = db(); if (!d) return screen('أكواد المدرسين', gate('محتاج اتصال بالإنترنت'));
    screen('أكواد المدرسين', '<div class="card"><b style="font-size:14px">كود مدرس جديد</b>' +
      '<input id="tname" placeholder="اسم المدرس" style="width:100%;margin-top:8px;padding:11px;border-radius:12px;border:1px solid var(--bd);font-family:inherit;font-size:13px">' +
      '<input id="tsubj" placeholder="المادة" style="width:100%;margin-top:8px;padding:11px;border-radius:12px;border:1px solid var(--bd);font-family:inherit;font-size:13px">' +
      '<button class="btn" onclick="YNP.newTeacher()">توليد كود</button><div id="newcode" style="font-size:15px;font-weight:800;color:var(--navy,#0A2440);margin-top:10px;letter-spacing:3px;text-align:center"></div></div>' +
      '<div id="codelist"></div>');
    d.collection('accessCodes').limit(50).get().then(function (q) {
      var arr = []; q.forEach(function (x) { arr.push(Object.assign({ code: x.id }, x.data() || {})); });
      var box = document.getElementById('codelist'); if (!box) return;
      box.innerHTML = '<div class="card"><b style="font-size:14px">الأكواد (' + arr.length + ')</b>' + (arr.length ? arr.map(function (c) {
        return '<div class="row" style="margin-top:8px"><i>' + ic('lock', 16) + '</i><div style="flex:1"><b dir="ltr" style="font-size:13px;letter-spacing:2px">' + esc(c.code) + '</b><small>' + esc(c.name || '') + ' · ' + esc(c.subject || '') + ' · ' + esc(roleAr(c.role)) + (c.active === false ? ' · ملغي' : '') + '</small></div>' +
          '<span onclick="YNP.revoke(\'' + c.code + '\',' + (c.active === false ? 'true' : 'false') + ')" style="font-size:12px;color:' + (c.active === false ? '#1B6E3C' : '#B23') + ';padding:6px">' + (c.active === false ? 'تفعيل' : 'إلغاء') + '</span></div>';
      }).join('') : '<small style="color:var(--mut);font-size:12.5px;display:block;margin-top:8px">مفيش أكواد لسه</small>') + '</div>';
    }).catch(function () { });
  }
  function newTeacher() {
    var d = db(); if (!d) return toast('محتاج اتصال');
    var nm = (document.getElementById('tname') || {}).value || '', sj = (document.getElementById('tsubj') || {}).value || '';
    var c = genCode();
    d.doc('accessCodes/' + c).set({ role: 'teacher', name: nm, subject: sj, active: true, at: Date.now() }).then(function () {
      var el = document.getElementById('newcode'); if (el) el.textContent = c;
      toast('اتولد الكود'); setTimeout(codes, 900);
    }).catch(function () { toast('مش قادر — راجع صلاحياتك'); });
  }
  function revoke(code, on) {
    var d = db(); if (!d) return toast('محتاج اتصال');
    d.doc('accessCodes/' + code).set({ active: !!on }, { merge: true }).then(function () { toast('اتحدّث'); codes(); }).catch(function () { toast('مش قادر'); });
  }

  /* ===== لوحة ولي الأمر ===== */
  function parent() {
    if (!uid()) return screen('لوحة ولي الأمر', '<div class="card"><b style="font-size:14px">محتاج تسجيل دخول</b><p style="font-size:12.5px;color:var(--mut);line-height:1.8;margin:8px 0 12px">سجّل دخول بحساب ولي الأمر الأول، وبعدها تدخل كود ابنك.</p><button class="btn" onclick="YN.go(function(){YNX.auth(\'login\')})">تسجيل الدخول</button></div>');
    var child = LS('yn_parent_child') || '';
    if (!child) return parentCode();
    dash(child);
  }
  function screen(t, h) {
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YN.go(YN.home)">' + ic('back', 14) + ' الرئيسية</span><h1>' + esc(t) + '</h1></div>' + h;
    window.scrollTo(0, 0);
  }
  function parentCode() {
    screen('لوحة ولي الأمر', '<div class="card"><b style="font-size:14px">ادخل كود ابنك</b>' +
      '<p style="font-size:12.5px;color:var(--mut);line-height:1.8;margin:8px 0 10px">الكود ٦ حروف/أرقام، بتلاقيه في حساب ابنك في التطبيق (شاشة حسابي).</p>' +
      '<input id="pcode" maxlength="6" dir="ltr" style="width:100%;padding:13px;border-radius:12px;border:1px solid var(--bd);font-family:inherit;font-size:18px;letter-spacing:6px;text-align:center;text-transform:uppercase">' +
      '<button class="btn" onclick="YNP.linkChild()">ربط ومتابعة</button><div id="perr" style="font-size:12.5px;color:#B23;margin-top:8px"></div></div>');
  }
  function linkChild() {
    var v = ((document.getElementById('pcode') || {}).value || '').trim().toUpperCase();
    var d = db(); var e = document.getElementById('perr');
    if (v.length !== 6) { if (e) e.textContent = 'الكود ٦ حروف بالظبط'; return; }
    if (!d) { if (e) e.textContent = 'محتاج اتصال بالإنترنت'; return; }
    d.doc('parentCodes/' + v).get().then(function (s) {
      if (!s.exists) throw new Error('الكود مش موجود — راجع ابنك');
      var cu = s.data().uid; LS('yn_parent_child', cu);
      var id = uid() + '_' + cu;
      return d.doc('parentLinks/' + id).set({ student: cu, parent: uid(), at: Date.now(), code: v }, { merge: true }).then(function () { dash(cu); });
    }).catch(function (err) { if (e) e.textContent = err.message || 'مش عارف أتحقق من الكود'; });
  }
  function dash(cu) {
    var d = db(); if (!d) return screen('لوحة ولي الأمر', gate('محتاج اتصال بالإنترنت'));
    screen('متابعة الابن', '<div class="card" style="text-align:center;padding:22px"><small style="color:var(--mut);font-size:12px">بنجيب بيانات الابن…</small></div>');
    var name = '', prog = {}, rows = [];
    d.doc('users/' + cu).get().then(function (s) { name = s.exists ? (s.data().name || 'الطالب') : 'الطالب'; return d.doc('progress/' + cu).get(); })
      .then(function (s) { prog = s.exists ? (s.data() || {}) : {}; return d.doc('results/' + cu).collection('items').orderBy('at', 'desc').limit(60).get(); })
      .then(function (q) { q.forEach(function (x) { rows.push(x.data() || {}); }); render(); })
      .catch(function () { render(); });
    function render() {
      var done = prog.done || {}, subs = window.S || [], tot = 0, dn = 0;
      var perSub = subs.map(function (s, i) {
        var t = 0, k = 0;
        s.u.forEach(function (u, j) { u.l.forEach(function (l, kk) { t++; if (done[i + '-' + j + '-' + kk]) k++; }); });
        tot += t; dn += k;
        return { n: s.ar || s.n, t: t, k: k, p: t ? Math.round(k / t * 100) : 0 };
      });
      var avg = 0, cnt = 0; rows.forEach(function (r) { if (typeof r.score === 'number') { avg += r.score; cnt++; } });
      avg = cnt ? Math.round(avg / cnt) : 0;
      var weak = {}; rows.forEach(function (r) { if (r.score != null && r.score < 60 && r.key) weak[r.key] = (weak[r.key] || 0) + 1; });
      var weakList = Object.keys(weak).sort(function (a, b) { return weak[b] - weak[a]; }).slice(0, 5);
      var days = {}; rows.forEach(function (r) { if (r.at) days[new Date(r.at).toDateString()] = 1; });
      var week = 0, d7 = Date.now() - 7 * 86400000; rows.forEach(function (r) { if (r.at && r.at > d7) week++; });
      var h = '<div class="card" style="text-align:center;padding:20px"><div style="width:56px;height:56px;border-radius:18px;background:var(--nv);color:#fff;display:grid;place-items:center;margin:0 auto 8px">' + ic('user', 26) + '</div><b style="font-size:16px">' + esc(name) + '</b><small style="display:block;color:var(--mut);font-size:12px;margin-top:4px">' + (prog.updatedAt ? 'آخر تحديث: ' + new Date(prog.updatedAt).toLocaleDateString('ar-EG') : 'لسه مفيش نشاط') + '</small></div>';
      h += '<div class="three" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px">' + stat('إنجاز المنهج', (tot ? Math.round(dn / tot * 100) : 0) + '%') + stat('متوسط الدرجات', avg + '%') + stat('امتحانات الأسبوع', week) + '</div>';
      h += '<div class="card"><b style="font-size:14px">المستوى في كل مادة</b>' + perSub.map(function (x) {
        return '<div style="margin-top:12px"><div style="display:flex;justify-content:space-between;font-size:12.5px"><span>' + esc(x.n) + '</span><span style="color:var(--mut)">' + x.k + '/' + x.t + ' · ' + x.p + '%</span></div>' + bar(x.p) + '</div>';
      }).join('') + '</div>';
      h += '<div class="card"><b style="font-size:14px">نقاط الضعف</b>' + (weakList.length ? weakList.map(function (k) {
        var p = k.split('-'), s = subs[+p[0]]; var l = s && s.u[+p[1]] && s.u[+p[1]].l[+p[2]];
        return '<div class="row" style="margin-top:6px"><i>' + ic('warn', 16) + '</i><div><b style="font-size:13px">' + esc(l ? l[0] : k) + '</b><small>' + esc(s ? (s.ar || s.n) : '') + ' · درجات أقل من ٦٠٪</small></div></div>';
      }).join('') : '<small style="color:var(--mut);font-size:12.5px;display:block;margin-top:8px">مفيش ضعف واضح لحد الآن</small>') + '</div>';
      h += '<div class="card"><b style="font-size:14px">أيام المذاكرة (آخر ١٤ يوم)</b><div style="display:flex;gap:4px;margin-top:10px;flex-wrap:wrap">' +
        Array.apply(null, Array(14)).map(function (_, i) {
          var dt = new Date(Date.now() - (13 - i) * 86400000);
          var on = !!days[dt.toDateString()];
          return '<div title="' + dt.toLocaleDateString('ar-EG') + '" style="width:22px;height:22px;border-radius:7px;background:' + (on ? '#0A2440' : '#EDF1F6') + '"></div>';
        }).join('') + '</div></div>';
      h += '<div class="card"><b style="font-size:14px">التقرير الأسبوعي</b><p style="font-size:13px;line-height:1.9;margin-top:8px;color:var(--mut)">' +
        (week ? ('ذاكر ' + week + ' امتحان في آخر ٧ أيام، ومتوسط درجاته ' + avg + '٪. ' + (weakList.length ? 'أهم حاجة يراجعها: ' + esc((function () { var p = weakList[0].split('-'), s = subs[+p[0]]; var l = s && s.u[+p[1]] && s.u[+p[1]].l[+p[2]]; return l ? l[0] : weakList[0]; })()) + '.' : 'مفيش نقطة ضعف واضحة.')) : 'مفيش نشاط في آخر ٧ أيام — يستاهل متابعة.') + '</p></div>';
      h += '<button class="btn gh" onclick="YNP.unlink()">تغيير الابن</button>';
      screen('متابعة ' + name, h);
    }
  }
  function unlink() { LS('yn_parent_child', ''); parent(); }

  /* ===== لوحة المدرس ===== */
  function teacher() {
    if (!uid()) return screen('لوحة المدرس', gate('سجّل دخول بحساب المدرس'));
    var d = db(); if (!d) return screen('لوحة المدرس', gate('محتاج اتصال بالإنترنت'));
    screen('لوحة المدرس', '<div class="card" style="text-align:center;padding:22px"><small style="color:var(--mut);font-size:12px">بنجهّز بيانات مادتك…</small></div>');
    var me = '', subs = [], rows = [];
    d.doc('users/' + uid()).get().then(function (s) { me = s.exists ? (s.data().name || '') : ''; subs = (s.exists && s.data().subjects) || []; return d.collection('enrollments').where('teacher', '==', uid()).get(); })
      .then(function (q) { var ps = []; q.forEach(function (x) {
        var sid = x.data().student, subj = x.data().subject;
        ps.push(Promise.all([d.doc('progress/' + sid).get(), d.doc('users/' + sid).get(),
          d.doc('results/' + sid).collection('items').orderBy('at', 'desc').limit(20).get().catch(function () { return { forEach: function () { } }; })]).then(function (r) {
          var res = []; r[2].forEach(function (y) { res.push(y.data() || {}); });
          rows.push({ id: sid, subject: subj, prog: r[0].exists ? (r[0].data() || {}) : {}, name: r[1].exists ? ((r[1].data() || {}).name || '') : '', results: res });
        }).catch(function () { rows.push({ id: sid, subject: subj, prog: {}, name: '', results: [] }); }));
      }); return Promise.all(ps); })
      .then(function () { render(); }).catch(function () { render(); });
    function render() {
      var h = '<div class="card"><b style="font-size:14px">' + esc(me || 'المدرس') + '</b><small style="display:block;color:var(--mut);font-size:12px;margin-top:4px">' + (subs.length ? 'المواد: ' + esc(subs.join(' · ')) : 'مفيش مواد متعيّنة — كلّم الإدارة') + '</small></div>';
      if (!rows.length) h += '<div class="card" style="text-align:center;padding:22px"><small style="color:var(--mut);font-size:12.5px">مفيش طلبة متسجلين في موادك لسه</small></div>';
      else h += '<div class="card"><b style="font-size:14px">طلبتي (' + rows.length + ')</b>' + rows.map(function (r) {
        var done = r.prog.done || {}, k = Object.keys(done).length, sc = (r.results || []).filter(function (x) { return typeof x.score === 'number'; });
        var avg = sc.length ? Math.round(sc.reduce(function (a, b) { return a + b.score; }, 0) / sc.length) : 0;
        return '<div class="row" style="margin-top:8px" onclick="YNP.student(\'' + r.id + '\')"><i>' + ic('user', 16) + '</i><div style="flex:1"><b style="font-size:13px">' + esc(r.name || (r.id.slice(0, 6) + '…')) + '</b><small>' + esc(r.subject || '') + ' · ' + k + ' درس مخلص · متوسط ' + avg + '٪</small></div><span style="color:var(--mut)">' + ic('back', 16) + '</span></div>';
      }).join('') + '</div>';
      var wc = {};
      rows.forEach(function (r) { (r.results || []).forEach(function (x) { (x.wrong || []).forEach(function (q) { wc[q] = (wc[q] || 0) + 1; }); }); });
      var top = Object.keys(wc).sort(function (a, b) { return wc[b] - wc[a]; }).slice(0, 6);
      h += '<div class="card"><b style="font-size:14px">أكتر أسئلة بيغلطوا فيها</b>' + (top.length ? top.map(function (q) {
        return '<div class="row" style="margin-top:8px"><i>' + ic('warn', 16) + '</i><div style="flex:1"><b dir="auto" style="font-size:12.8px;display:block;text-align:start">' + esc(q) + '</b><small>' + wc[q] + ' طالب غلط فيها</small></div></div>';
      }).join('') : '<small style="color:var(--mut);font-size:12.5px;display:block;margin-top:8px">لسه مفيش نتائج كفاية — بتتجمع لما الطلبة يمتحنوا وهم مسجلين دخول</small>') + '</div>';
      screen('لوحة المدرس', h);
    }
  }

  function student(sid) {
    var d = db(); if (!d) return screen('تقرير طالب', gate('محتاج اتصال بالإنترنت'));
    screen('تقرير طالب', '<div class="card" style="text-align:center;padding:22px"><small style="color:var(--mut);font-size:12px">بنجيب التقرير…</small></div>');
    var nm = '', prog = {}, res = [];
    d.doc('users/' + sid).get().then(function (s) { nm = s.exists ? ((s.data() || {}).name || 'طالب') : 'طالب'; return d.doc('progress/' + sid).get(); })
      .then(function (s) { prog = s.exists ? (s.data() || {}) : {}; return d.doc('results/' + sid).collection('items').orderBy('at', 'desc').limit(30).get(); })
      .then(function (q) { q.forEach(function (x) { res.push(x.data() || {}); }); render(); }).catch(function () { render(); });
    function render() {
      var done = prog.done || {}, subs = window.S || [], tot = 0, dn = 0;
      var per = subs.map(function (s, i) { var t = 0, k = 0; s.u.forEach(function (u, j) { u.l.forEach(function (l, kk) { t++; if (done[i + '-' + j + '-' + kk]) k++; }); }); tot += t; dn += k; return { n: s.ar || s.n, t: t, k: k, p: t ? Math.round(k / t * 100) : 0 }; });
      var sc = res.filter(function (x) { return typeof x.score === 'number'; });
      var avg = sc.length ? Math.round(sc.reduce(function (a, b) { return a + b.score; }, 0) / sc.length) : 0;
      var h = '<div class="card" style="text-align:center;padding:18px"><b style="font-size:16px">' + esc(nm) + '</b><small style="display:block;color:var(--mut);font-size:12px;margin-top:4px">' + (tot ? Math.round(dn / tot * 100) : 0) + '٪ من المنهج · متوسط ' + avg + '٪ · ' + sc.length + ' امتحان</small></div>';
      h += '<div class="card"><b style="font-size:14px">المستوى في كل مادة</b>' + per.map(function (x) { return '<div style="margin-top:12px"><div style="display:flex;justify-content:space-between;font-size:12.5px"><span>' + esc(x.n) + '</span><span style="color:var(--mut)">' + x.k + '/' + x.t + '</span></div>' + bar(x.p) + '</div>'; }).join('') + '</div>';
      h += '<div class="card"><b style="font-size:14px">آخر الامتحانات</b>' + (sc.length ? sc.slice(0, 8).map(function (x) {
        return '<div class="row" style="margin-top:6px"><i>' + ic('check', 16) + '</i><div><b style="font-size:12.8px">' + esc(String(x.key || '')) + '</b><small>' + x.score + '٪ · ' + (x.at ? new Date(x.at).toLocaleDateString('ar-EG') : '') + '</small></div></div>';
      }).join('') : '<small style="color:var(--mut);font-size:12.5px;display:block;margin-top:8px">مفيش امتحانات لسه</small>') + '</div>';
      var wr = {}; res.forEach(function (x) { (x.wrong || []).forEach(function (q) { wr[q] = (wr[q] || 0) + 1; }); });
      var top = Object.keys(wr).sort(function (a, b) { return wr[b] - wr[a]; }).slice(0, 5);
      h += '<div class="card"><b style="font-size:14px">أسئلة بيغلط فيها</b>' + (top.length ? top.map(function (q) { return '<div class="row" style="margin-top:6px"><i>' + ic('warn', 16) + '</i><div><b dir="auto" style="font-size:12.6px;display:block;text-align:start">' + esc(q) + '</b><small>' + wr[q] + ' مرة</small></div></div>'; }).join('') : '<small style="color:var(--mut);font-size:12.5px;display:block;margin-top:8px">مفيش أخطاء مسجّلة</small>') + '</div>';
      screen('تقرير ' + nm, h);
    }
  }
  /* ===== لوحة الإدارة ===== */
  function admin() {
    if (!uid()) return screen('لوحة الإدارة', gate('سجّل دخول بحساب الإدارة'));
    var d = db(); if (!d) return screen('لوحة الإدارة', gate('محتاج اتصال بالإنترنت'));
    screen('لوحة الإدارة', '<div class="card" style="text-align:center;padding:22px"><small style="color:var(--mut);font-size:12px">بنجيب البيانات…</small></div>');
    var users = [], pres = {};
    d.collection('users').limit(60).get().then(function (q) { q.forEach(function (x) { users.push(Object.assign({ id: x.id }, x.data() || {})); }); return d.collection('presence').limit(60).get(); })
      .then(function (q) { q.forEach(function (x) { pres[x.id] = (x.data() || {}).at || 0; }); render(); })
      .catch(function () { render(); });
    function render() {
      var online = Object.keys(pres).filter(function (k) { return Date.now() - pres[k] < 3 * 60000; }).length;
      var banned = users.filter(function (u) { return u.banned; }).length;
      var h = '<div class="three" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px">' + stat('طلبة (من إجمالي ' + users.length + ')', users.filter(function (u) { return u.role === 'student'; }).length) + stat('أونلاين', online) + stat('محظورين', banned) + '</div>';
      h += '<div class="card"><b style="font-size:14px">المستخدمين</b>' + (users.length ? users.map(function (u) {
        return '<div class="row" style="margin-top:8px"><i>' + ic('user', 16) + '</i><div style="flex:1"><b style="font-size:13px">' + esc(u.name || u.id.slice(0, 6)) + '</b><small>' + esc(roleAr(u.role)) + (u.banned ? ' · محظور' : '') + (Date.now() - (pres[u.id] || 0) < 3 * 60000 ? ' · أونلاين' : '') + '</small></div>' +
          '<span onclick="YNP.ban(\'' + u.id + '\',' + (u.banned ? 'false' : 'true') + ')" style="font-size:12px;color:' + (u.banned ? '#1B6E3C' : '#B23') + ';padding:6px">' + (u.banned ? 'فك الباند' : 'باند') + '</span></div>';
      }).join('') : '<small style="color:var(--mut);font-size:12.5px;display:block;margin-top:8px">مفيش مستخدمين لسه</small>') + '</div>';
      h += '<button class="btn gh" onclick="YN.go(YNP.codes)">إدارة أكواد المدرسين</button>';
      screen('لوحة الإدارة', h);
    }
  }
  function ban(id, v) {
    var d = db(); if (!d) return toast('محتاج اتصال');
    d.doc('users/' + id).set({ banned: v }, { merge: true }).then(function () { toast(v ? 'اتحظر' : 'اتفك'); admin(); }).catch(function () { toast('مش قادر — راجع صلاحياتك'); });
  }

  window.YNP = { route: routeByRole, landing: landing, glogin: function () { if (window.YN && YN.googleLogin) YN.googleLogin(); }, adminEmails: ADMIN_EMAILS, isAdminEmail: isAdminEmail, codes: codes, newTeacher: newTeacher, revoke: revoke, codeLogin: codeLogin, useCode: useCode, student: student, parent: parent, linkChild: linkChild, unlink: unlink, teacher: teacher, admin: admin, ban: ban, sync: syncNow, _db: null, _api: API, _setDb: function (x) { API.db = x; } };
  YN.parent = parent; YN.teacher = teacher; YN.admin = admin;
  window.YN = YN;

  landing();
  setInterval(function () { try { routeByRole(); } catch (e) { } }, 3000);
})();
