/* يلا نذاكر — مميزات ذاكرة (الذكاء الاصطناعي) */
(function () {
  var YN = window.YN || {};
  var APP = document.getElementById('app');
  var $ = function (id) { return document.getElementById(id); };
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function LS(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function JS(k, d) { try { var v = JSON.parse(LS(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function toast(m) { var t = $('toast'); if (!t) return; t.textContent = m; t.className = 'on'; clearTimeout(toast._t); toast._t = setTimeout(function () { t.className = ''; }, 2200); }
  function ic(n, s) { s = s || 20; var d = { back: '<path d="M9 6l6 6-6 6"/>', up: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', bag: '<path d="M6 8h12l1 12H5z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>', card: '<rect x="3" y="6" width="18" height="12" rx="3"/><path d="M7 12h4"/>', map: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="8" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8 7l8 1M7.5 8.5l3.5 7.5M16.5 10l-3 6"/>', list: '<path d="M4 7h16M4 12h16M4 17h10"/>', slide: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M8 10h8M8 14h5"/>', exam: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 10l2 2 4-4M8 16h8"/>', trash: '<path d="M4 7h16M9 7V5h6v2M6.5 7l.8 12.5h9.4L17.5 7"/>', warn: '<path d="M12 4 21 19H3z"/><path d="M12 10v4M12 17h.01"/>', save: '<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7"/>', spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>' }[n] || ''; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; }

  /* ===== إعدادات في مكان واحد ===== */
  var CFG = {
    endpoint: LS('yn_ai_ep') || 'https://yalla-nezaker-ai.yousefsayed1422011.workers.dev',
    model: LS('yn_ai_model') || 'gemini-3.5-flash-lite',
    maxMB: 15
  };
  var MODELS = ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-3.6-flash'];

  var KINDS = [
    { k: 'summary', t: 'ملخص', ic: 'list' },
    { k: 'questions', t: 'أسئلة', ic: 'exam' },
    { k: 'mindmap', t: 'خريطة ذهنية', ic: 'map' },
    { k: 'flashcards', t: 'بطاقات مراجعة', ic: 'card' },
    { k: 'slides', t: 'شرائح', ic: 'slide' }
  ];
  var ST = { file: null, text: '', kinds: { summary: 1, questions: 1 }, busy: false, res: null, lesson: null, tab: 'summary', picked: {}, scope: 'lesson' };

  function lessonOptions(sel) {
    var out = '<option value="__bag"' + (sel === '__bag' ? ' selected' : '') + '>شنطتي — من غير درس</option>';
    out += '<option value="">— من غير درس —</option>';
    (window.S || []).forEach(function (s, i) {
      s.u.forEach(function (u, j) { u.l.forEach(function (l, k) {
        var key = i + '-' + j + '-' + k;
        out += '<option value="' + key + '"' + (key === sel ? ' selected' : '') + '>' + esc(s.ar || s.n) + ' · ' + esc(l[0]) + '</option>';
      }); });
    });
    return out;
  }
  function lessonName(key) {
    if (key === '__bag') return 'شنطتي';
    var p = String(key || '').split('-'); if (p.length !== 3) return 'درس';
    var s = (window.S || [])[+p[0]]; if (!s) return 'درس';
    var u = s.u[+p[1]]; if (!u) return 'درس';
    var l = u.l[+p[2]]; return l ? l[0] : 'درس';
  }
  function items() { return JS('yn_ai_items', {}); }
  function saveItem(key, kind, data, src) {
    var all = items(); var arr = all[key] || [];
    arr.push({ id: 'ai' + Date.now(), kind: kind, data: data, src: src || '', ts: Date.now() });
    all[key] = arr; LS('yn_ai_items', JSON.stringify(all));
  }
  function dropItem(key, id) {
    var all = items(); all[key] = (all[key] || []).filter(function (x) { return x.id !== id; });
    LS('yn_ai_items', JSON.stringify(all));
  }

  /* ===== الشاشة الرئيسية ===== */
  function hub() {
    ST.lesson = ST.lesson || (function () { var l = JS('yn_last', null); return l ? (l.i + '-' + l.j + '-' + l.k) : ''; })();
    var h = '<div class="hero"><span class="back" onclick="YN.go(YN.home)">' + ic('back', 14) + ' الرئيسية</span>' +
      '<h1>مميزات ذاكرلي</h1><p style="margin:6px 0 0;font-size:12.5px;opacity:.85">ارفع PDF أو صورة أو تسجيل محاضرة — ونطلعلك ملخص وأسئلة وخريطة وبطاقات وشرائح</p></div>';
    h += '<div class="card"><b style="font-size:14px">١) ارفع الملف أو الصق النص</b>' +
      '<div id="drop" style="margin-top:10px;border:1.5px dashed var(--bd);border-radius:14px;padding:16px;text-align:center;background:#FBFCFE">' +
      '<label for="f" style="display:inline-flex;align-items:center;gap:8px;background:var(--nv);color:#fff;border-radius:12px;padding:11px 16px;font-size:13px;font-weight:700;cursor:pointer">' + ic('up', 18) + ' اختار ملف من جهازك</label>' +
      '<input id="f" type="file" accept=".pdf,application/pdf,image/*,audio/*" style="display:none" onchange="YNAI.pick(this)">' +
      '<div id="fname" style="font-size:12px;color:var(--mut);margin-top:9px">' + (ST.file ? esc(ST.file.name) + ' · ' + (ST.file.size / 1048576).toFixed(1) + ' ميجا' : 'مفيش ملف مختار — PDF أو صورة أو تسجيل صوتي، لحد ' + CFG.maxMB + ' ميجا') + '</div>' +
      '</div>' +
      '<label style="display:block;font-size:12px;color:var(--mut);margin-top:14px">أو الصق نص الدرس</label>' +
      '<textarea id="txt" oninput="YNAI.txt(this.value)" style="width:100%;min-height:84px;margin-top:6px;padding:12px;border-radius:12px;border:1px solid var(--bd);font-family:inherit;font-size:13.5px" placeholder="الصق هنا…">' + esc(ST.text) + '</textarea>' +
      '</div>';
    h += '<div class="card"><b style="font-size:14px">المحتوى ده إيه؟</b>' +
      '<div style="display:flex;gap:8px;margin-top:10px">' +
      ['lesson', 'book'].map(function (k) {
        var on = ST.scope === k;
        var lab = k === 'lesson' ? 'ملخص درس' : 'ملخص كتاب';
        return '<button onclick="YNAI.scope(\'' + k + '\')" style="flex:1;border:1px solid ' + (on ? 'var(--nv)' : 'var(--bd)') + ';background:' + (on ? 'var(--nv)' : '#fff') + ';color:' + (on ? '#fff' : 'var(--nv)') + ';border-radius:12px;padding:10px;font-family:inherit;font-size:12.5px;font-weight:700">' + lab + '</button>';
      }).join('') + '</div>' +
      '<small style="display:block;color:var(--mut);font-size:11.5px;margin-top:8px;line-height:1.6">' + (ST.scope === 'book' ? 'الكتاب بيتلخص فصل فصل، وبيتحفظ في شنطتي لأن مش تابع لدرس.' : 'الدرس بيتلخص كنقط مركزة، وتقدر تحفظه في درس أو في شنطتي.') + '</small></div>';
    h += '<div class="card"><b style="font-size:14px">٢) اختار اللي عايزه</b><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">' +
      KINDS.map(function (x) {
        var on = ST.kinds[x.k];
        return '<button onclick="YNAI.kind(\'' + x.k + '\')" style="border:1px solid ' + (on ? 'var(--nv)' : 'var(--bd)') + ';background:' + (on ? 'var(--nv)' : '#fff') + ';color:' + (on ? '#fff' : 'var(--nv)') + ';border-radius:999px;padding:8px 13px;font-family:inherit;font-size:12.5px;display:flex;align-items:center;gap:6px">' + ic(x.ic, 15) + ' ' + x.t + '</button>';
      }).join('') + '</div>' +
      '<label style="display:block;font-size:12px;color:var(--mut);margin-top:14px">٣) احفظه في أنهي درس</label>' +
      '<select id="lsel" onchange="YNAI.lessonPick(this.value)" style="width:100%;margin-top:6px;padding:11px;border-radius:12px;border:1px solid var(--bd);font-family:inherit;font-size:13px;background:#fff">' + lessonOptions(ST.lesson) + '</select>' +
      '<button class="btn gh" style="margin-top:10px" onclick="YN.go(YNAI.bag)">' + ic('bag', 18) + ' شنطتي (' + ((items()['__bag'] || []).length) + ')</button>' +
      '<button class="btn" style="margin-top:14px" onclick="YNAI.run()">' + ic('spark', 18) + (ST.busy ? ' بنجهّز…' : ' شغّل') + '</button>' +
      '<button class="btn gh" onclick="YN.go(YNAI.settings)">' + ic('gear', 18) + ' إعدادات الاتصال</button>' +
      '<div id="aiout" style="margin-top:12px"></div></div>';
    var saved = items()[ST.lesson] || [];
    h += '<h2 class="h">محفوظ في الدرس' + (ST.lesson ? ' — ' + esc(lessonName(ST.lesson)) : '') + '</h2>';
    h += saved.length ? saved.map(function (x) {
      return '<div class="row"><i>' + ic('save', 17) + '</i><div style="flex:1" onclick="YNAI.open(\'' + x.id + '\')"><b>' + kindName(x.kind) + '</b><small>' + new Date(x.ts).toLocaleDateString('ar-EG') + (x.src ? ' · ' + esc(x.src) : '') + '</small></div>' +
        '<span onclick="YNAI.del(\'' + x.id + '\')" style="color:#B23;padding:6px">' + ic('trash', 17) + '</span></div>';
    }).join('') : '<div class="card" style="text-align:center;padding:22px"><small style="color:var(--mut);font-size:12.5px">لسه مفيش حاجة محفوظة في الدرس ده</small></div>';
    APP.innerHTML = h; window.scrollTo(0, 0);
  }
  function kindName(k) { var f = KINDS.filter(function (x) { return x.k === k; })[0]; return f ? f.t : k; }


  /* ===== شنطتي ===== */
  function bag() {
    var arr = (items()['__bag'] || []).slice().sort(function (a, b) { return b.ts - a.ts; });
    var h = '<div class="hero"><span class="back" onclick="YN.go(YNAI.hub)">' + ic('back', 14) + ' رجوع</span><h1>شنطتي</h1><p style="margin:6px 0 0;font-size:12.5px;opacity:.85">كل اللي حفظته من غير ما تربطه بدروس — ' + arr.length + ' حاجة</p></div>';
    if (!arr.length) {
      h += '<div class="card" style="text-align:center;padding:28px"><b style="font-size:14px">شنطتك فاضية</b><p style="font-size:12.5px;color:var(--mut);margin-top:8px;line-height:1.7">من «مميزات ذاكري» اختار «شنطتي» بدل الدرس، وأي ملخص أو أسئلة أو خريطة هتتحفظ هنا.</p></div>';
    } else {
      var groups = {};
      arr.forEach(function (x) { var d = new Date(x.ts); var k = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); (groups[k] = groups[k] || []).push(x); });
      Object.keys(groups).forEach(function (k) {
        var d = new Date(groups[k][0].ts);
        h += '<h2 class="h" style="font-size:12.5px;color:var(--mut);margin:14px 2px 8px">' + d.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' }) + '</h2>';
        h += groups[k].map(function (x) {
          var prev = preview(x.kind, x.data);
          return '<div class="card" style="margin-bottom:8px;padding:12px 14px"><div style="display:flex;align-items:flex-start;gap:10px">' +
            '<span style="width:34px;height:34px;border-radius:11px;background:var(--soft);color:var(--nv);display:grid;place-items:center;flex:0 0 34px">' + ic('save', 16) + '</span>' +
            '<div style="flex:1;min-width:0" onclick="YNAI.bagOpen(\'' + x.id + '\')"><b style="font-size:13.5px;display:block">' + kindName(x.kind) + '</b>' +
            '<small style="display:block;color:var(--mut);font-size:11.5px;margin-top:3px;line-height:1.5" dir="auto">' + esc(prev) + '</small></div>' +
            '<span onclick="YNAI.bagDel(\'' + x.id + '\')" style="color:#B23;padding:6px">' + ic('trash', 17) + '</span></div></div>';
        }).join('');
      });
    }
    APP.innerHTML = h; window.scrollTo(0, 0);
  }
  function preview(kind, d) {
    if (!d) return '';
    if (kind === 'summary') return String(d.title || '') + ' — ' + ((d.bullets || [])[0] || '');
    if (kind === 'questions') { var q = (d.questions || d.items || [])[0]; return q ? (q.q || q.question || q.t || '') : 'أسئلة'; }
    if (kind === 'mindmap') return String(d.title || 'خريطة ذهنية');
    if (kind === 'flashcards') { var c = (d.cards || [])[0]; return c ? (c.front || c.q || '') : 'بطاقات مراجعة'; }
    if (kind === 'slides') { var s2 = (d.slides || [])[0]; return s2 ? (s2.title || '') : 'شرائح'; }
    return '';
  }
  function bagOpen(id) {
    var it = (items()['__bag'] || []).filter(function (x) { return x.id === id; })[0]; if (!it) return;
    ST.lesson = '__bag'; ST.res = {}; ST.res[it.kind] = it.data; ST.tab = it.kind; result();
  }
  function bagDel(id) { dropItem('__bag', id); toast('اتشال من شنطتي'); bag(); }

  function settings() {
    var h = '<div class="hero"><span class="back" onclick="YN.go(YNAI.hub)">' + ic('back', 14) + ' رجوع</span><h1>إعدادات الاتصال</h1></div>' +
      '<div class="card"><b style="font-size:14px">عنوان السيرفر</b>' +
      '<p style="font-size:12.5px;color:var(--mut);line-height:1.7;margin:6px 0 8px">المفتاح مينفعش يبقى في التطبيق. البرنامج بيبعت الطلب لسيرفر صغير إحنا شغلينه، والسيرفر هو اللي بيكلم Gemini.</p>' +
      '<input id="ep" value="' + esc(CFG.endpoint) + '" dir="ltr" style="width:100%;padding:11px;border-radius:12px;border:1px solid var(--bd);font-family:inherit;font-size:12.5px">' +
      '<label style="display:block;font-size:12px;color:var(--mut);margin-top:12px">الموديل</label>' +
      '<select id="mdl" style="width:100%;margin-top:6px;padding:11px;border-radius:12px;border:1px solid var(--bd);font-family:inherit;font-size:13px;background:#fff">' +
      MODELS.map(function (m) { return '<option' + (m === CFG.model ? ' selected' : '') + '>' + m + '</option>'; }).join('') + '</select>' +
      '<button class="btn" onclick="YNAI.saveCfg()">حفظ</button>' +
      '<button class="btn gh" onclick="YNAI.testCfg()">اختبر الاتصال</button>' +
      '<div id="tres" style="margin-top:10px;font-size:12.5px"></div></div>';
    APP.innerHTML = h; window.scrollTo(0, 0);
  }

  /* ===== التشغيل ===== */
  function readFile(f) {
    return new Promise(function (res, rej) {
      var r = new FileReader();
      r.onload = function () { res(String(r.result).split(',')[1] || ''); };
      r.onerror = rej; r.readAsDataURL(f);
    });
  }
  function run() {
    if (ST.busy) return;
    var kinds = Object.keys(ST.kinds).filter(function (k) { return ST.kinds[k]; });
    if (!kinds.length) return toast('اختار حاجة واحدة على الأقل');
    if (!ST.file && !ST.text.trim()) return toast('ارفع ملف أو الصق نص الأول');
    if (ST.file && ST.file.size > CFG.maxMB * 1048576) return toast('الملف أكبر من ' + CFG.maxMB + ' ميجا — قسّمه');
    ST.busy = true; out('<div style="color:var(--mut);font-size:12.5px">بنقرا الملف وبنجهّز…</div>');
    var body = { model: CFG.model, kinds: kinds, scope: ST.scope, lesson: ST.lesson || '', text: ST.text || '' };
    (ST.file ? readFile(ST.file).then(function (b64) { body.file = { name: ST.file.name, mime: ST.file.type || 'application/octet-stream', data: b64 }; }) : Promise.resolve())
      .then(function () {
        return fetch(CFG.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      })
      .then(function (r) { return r.text().then(function (t) { var j; try { j = JSON.parse(t); } catch (e) { throw new Error('رد غير مفهوم من السيرفر'); } if (!r.ok) throw new Error(j.error || ('خطأ ' + r.status)); return j; }); })
      .then(function (j) {
        ST.busy = false; ST.res = j.data || j; ST.tab = kinds[0];
        out('<div style="color:#1B6E3C;font-size:12.5px">تم ✓ — النتيجة تحت</div>');
        result();
      })
      .catch(function (e) { ST.busy = false; out('<div style="color:#B23;font-size:12.5px">' + esc(e.message || 'مشكلة في الاتصال') + '</div>'); });
  }
  function out(h) { var o = $('aiout'); if (o) o.innerHTML = h; }

  /* ===== عرض النتيجة ===== */
  function result() {
    var d = ST.res || {};
    var tabs = Object.keys(d).filter(function (k) { return d[k]; });
    if (!tabs.length) return toast('مفيش نتيجة');
    ST.tab = tabs.indexOf(ST.tab) >= 0 ? ST.tab : tabs[0];
    var h = '<div class="hero"><span class="back" onclick="YN.go(YNAI.hub)">' + ic('back', 14) + ' رجوع</span><h1>' + esc(lessonName(ST.lesson) || 'النتيجة') + '</h1></div>';
    h += '<div style="display:flex;gap:8px;overflow:auto;padding:2px 0 10px">' + tabs.map(function (k) {
      var on = k === ST.tab;
      return '<button onclick="YNAI.tab(\'' + k + '\')" style="white-space:nowrap;border:1px solid ' + (on ? 'var(--nv)' : 'var(--bd)') + ';background:' + (on ? 'var(--nv)' : '#fff') + ';color:' + (on ? '#fff' : 'var(--nv)') + ';border-radius:999px;padding:8px 12px;font-family:inherit;font-size:12.5px">' + kindName(k) + '</button>';
    }).join('') + '</div>';
    h += '<div class="card">' + render(ST.tab, d[ST.tab]) + '</div>';
    h += '<button class="btn" onclick="YNAI.save()">' + ic('save', 18) + (ST.lesson === '__bag' ? ' احفظ في شنطتي' : ' احفظ في الدرس') + '</button>';
    h += '<button class="btn gh" onclick="YNAI.saveAll()">احفظ كل الأقسام</button>';
    APP.innerHTML = h; window.scrollTo(0, 0);
  }
  function render(kind, d) {
    if (!d) return '';
    if (kind === 'summary') {
      var pts = d.points || d.summary || d;
      if (typeof pts === 'string') return '<p dir="auto" style="font-size:13.5px;line-height:1.9;text-align:start">' + esc(pts) + '</p>';
      return (d.title ? '<b dir="auto" style="font-size:15px;display:block;text-align:start">' + esc(d.title) + '</b>' : '') + '<ul style="margin:10px 0 0;padding-inline-start:18px;font-size:13.5px;line-height:1.9">' +
        pts.map(function (p) { return '<li dir="auto" style="text-align:start">' + esc(p) + '</li>'; }).join('') + '</ul>';
    }
    if (kind === 'questions') {
      var qs = d.questions || d;
      return qs.map(function (q, qi) {
        var opts = q.options || [];
        return '<div style="margin-bottom:18px"><b dir="auto" style="font-size:13.5px;display:block;text-align:start">' + (qi + 1) + '. ' + esc(q.q || q.question || '') + '</b>' +
          '<div style="margin-top:8px">' + opts.map(function (o, oi) {
            return '<div dir="auto" onclick="YNAI.ans(this,' + oi + ',' + (q.answer | 0) + ')" style="border:1px solid var(--bd);border-radius:12px;padding:10px 12px;margin-bottom:7px;font-size:13px;cursor:pointer;text-align:start">' + esc(o) + '</div>';
          }).join('') + '</div>' +
          (q.why ? '<div style="font-size:12px;color:var(--mut);margin-top:4px">' + esc(q.why) + '</div>' : '') + '</div>';
      }).join('');
    }
    if (kind === 'flashcards') {
      var cs = d.cards || d;
      return '<small style="display:block;color:var(--mut);font-size:11.5px;margin-bottom:8px">دوس على أي كارت يبان الجواب</small>' + cs.map(function (c, i) {
        return '<div class="card" style="margin-bottom:10px;background:#FBFCFE" onclick="this.querySelector(\'small\').style.display=\'block\'">' +
          '<b dir="auto" style="font-size:13.5px;display:block;text-align:start">' + esc(c.front || c.q || '') + '</b><small dir="auto" style="display:none;color:var(--mut);font-size:12.5px;margin-top:6px;text-align:start">' + esc(c.back || c.a || '') + '</small></div>';
      }).join('');
    }
    if (kind === 'slides') {
      var ss = d.slides || d;
      return ss.map(function (s, i) {
        return '<div class="card" style="margin-bottom:10px"><b dir="auto" style="font-size:13.5px;display:block;text-align:start">' + (i + 1) + '. ' + esc(s.title || '') + '</b>' +
          '<ul style="margin:8px 0 0;padding-inline-start:18px;font-size:12.8px;line-height:1.8">' + (s.bullets || []).map(function (b) { return '<li dir="auto" style="text-align:start">' + esc(b) + '</li>'; }).join('') + '</ul></div>';
      }).join('');
    }
    if (kind === 'mindmap') return mindmap(d);
    return '<pre style="font-size:11px;white-space:pre-wrap">' + esc(JSON.stringify(d, null, 1)) + '</pre>';
  }
  function mindmap(d) {
    var root = (d && (d.title || d.name)) || 'خريطة ذهنية';
    var branches = (d && (d.children || d.branches)) || [];
    function nm(x) { return typeof x === 'string' ? x : (x.title || x.name || x.label || ''); }
    function kids(x) { return (typeof x === 'object' && (x.children || x.branches || x.items || x.points)) || []; }
    var h = '<div dir="rtl" style="padding:6px 2px 2px">' +
      '<div style="margin:0 auto;max-width:430px;background:var(--nv);color:#fff;border-radius:16px;padding:15px 18px;text-align:center;font-weight:800;font-size:15px;line-height:1.5" dir="auto">' + esc(root) + '</div>' +
      '<div style="height:20px;width:2px;background:#DCE3EC;margin:0 auto"></div>';
    if (!branches.length) {
      h += '<div style="text-align:center;color:var(--mut);font-size:12.5px">مفيش فروع في الخريطة</div></div>';
      return h;
    }
    h += '<div style="position:relative;padding-right:20px">' +
      '<span style="position:absolute;top:0;bottom:18px;right:7px;width:2px;background:#DCE3EC"></span>' +
      branches.map(function (b) {
        var t = nm(b), ch = kids(b);
        return '<div style="position:relative;background:#fff;border:1px solid #E3E8EF;border-radius:14px;padding:12px 14px;margin-bottom:10px">' +
          '<span style="position:absolute;right:-13px;top:24px;width:13px;height:2px;background:#DCE3EC"></span>' +
          '<b style="display:block;color:var(--nv);font-size:13.5px;line-height:1.5" dir="auto">' + esc(t) + '</b>' +
          (ch.length ? '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:9px">' + ch.map(function (c) {
            return '<span style="background:#F1F5FA;border:1px solid #E3E8EF;border-radius:999px;padding:5px 11px;font-size:11.5px;color:#33475B;line-height:1.4" dir="auto">' + esc(nm(c)) + '</span>';
          }).join('') + '</div>' : '') +
          '</div>';
      }).join('') + '</div></div>';
    return h;
  }


  /* ===== المساعد الذكي (شات) ===== */
  var CH = { busy: false };
  function chatLoad() { return JS('yn_chat', []) || []; }
  function chatSave(a) { LS('yn_chat', JSON.stringify(a.slice(-40))); }
  function chatCtx() {
    var l = JS('yn_last', null); if (!l) return {};
    var s = (window.S || [])[l.i]; if (!s) return {};
    var u = s.u && s.u[l.j], les = u && u.l && u.l[k2(l)];
    var body = les ? String(les[1] || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '';
    var les_txt = les ? (String(les[0] || '') + (body ? ': ' + body : '')) : '';
    return { subject: String((s.ar || s.n) || '').slice(0, 200), lesson: les_txt.slice(0, 3000) };
  }
  function k2(l) { return l && l.k != null ? l.k : 0; }
  function ctxLabel() { var c = chatCtx(); if (!c.subject) return ''; var t = String(c.lesson || '').split(':')[0]; return c.subject + (t ? ' — ' + t.slice(0, 42) : ''); }
  function mdLite(t) {
    var x = esc(String(t || ''));
    x = x.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
    x = x.replace(/^\s*[-*]\s+/gm, '• ');
    x = x.replace(/\n{3,}/g, '\n\n');
    return x;
  }
  function bubble(m) {
    var me = m.role === 'user';
    return '<div dir="auto" style="align-self:' + (me ? 'flex-start' : 'flex-end') + ';max-width:86%;background:' + (me ? 'var(--nv)' : '#fff') + ';color:' + (me ? '#fff' : 'var(--nv)') + ';border:' + (me ? 'none' : '1px solid var(--bd)') + ';border-radius:16px;padding:11px 13px;font-size:13px;line-height:1.75;text-align:start;white-space:pre-wrap">' + (me ? esc(m.text) : mdLite(m.text)) + '</div>';
  }
  function chatRender(extra) {
    var a = chatLoad();
    var log = a.length ? a.map(bubble).join('') : '<div class="card" style="text-align:center;padding:22px"><b style="font-size:14px">اسألني أي حاجة</b><p style="font-size:12.5px;color:var(--mut);margin-top:8px;line-height:1.7">مثال: «اشرحلي الفرق بين البيانات والمعلومات» أو «اعملي أسئلة على درس أخلاقيات المعلومات».</p></div>';
    var h = '<div class="hero"><span class="back" onclick="YN.go(YN.home)">' + ic('back', 14) + ' الرئيسية</span><h1>المساعد الذكي</h1><p style="margin:6px 0 0;font-size:12.5px;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + (ctxLabel() ? esc(ctxLabel()) : 'اسأل في أي حاجة في المنهج') + '</p></div>';
    h += '<div id="chlog" style="display:flex;flex-direction:column;gap:10px;padding:2px 0 10px">' + log + (extra || '') + '</div>';
    h += '<div class="card"><textarea id="chin" placeholder="اكتب سؤالك…" style="width:100%;min-height:70px;padding:12px;border-radius:12px;border:1px solid var(--bd);font-family:inherit;font-size:13.5px"></textarea>' +
      '<div style="display:flex;gap:8px;margin-top:10px"><button class="btn" style="flex:1" onclick="YNAI.send()">' + ic('spark', 18) + ' ابعت</button>' +
      '<button class="btn gh" style="flex:0 0 52px;max-width:52px" onclick="YNAI.chatClear()">' + ic('trash', 17) + '</button></div></div>';
    APP.innerHTML = h; window.scrollTo(0, document.body.scrollHeight);
  }
  function chat() { CH.busy = false; chatRender(); }
  function send() {
    if (CH.busy) return;
    var el = $('chin'); var q = (el && el.value || '').trim();
    if (!q) return toast('اكتب سؤالك الأول');
    var a = chatLoad(); a.push({ role: 'user', text: q }); chatSave(a);
    CH.busy = true;
    chatRender('<div id="chthink" dir="auto" style="align-self:flex-end;background:#fff;border:1px solid var(--bd);border-radius:16px;padding:11px 14px;font-size:12.5px;color:var(--mut)">بفكر…</div>');
    var body = { mode: 'chat', model: CFG.model, context: chatCtx(), messages: a.slice(-20).map(function (m) { return { role: m.role, content: m.text }; }) };
    fetch(CFG.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.text().then(function (t) { var j; try { j = JSON.parse(t); } catch (e) { throw new Error('رد غير مفهوم من السيرفر'); } if (!r.ok) throw new Error(j.error || ('خطأ ' + r.status)); return j; }); })
      .then(function (j) {
        var rep = (j.data && (j.data.reply || j.data.answer)) || j.reply || j.answer || j.text || '';
        if (!rep) throw new Error('السيرفر رجع رد فاضي');
        var b = chatLoad(); b.push({ role: 'assistant', text: String(rep) }); chatSave(b);
        CH.busy = false; chatRender();
      })
      .catch(function (e) {
        CH.busy = false;
        chatRender('<div dir="auto" style="align-self:flex-end;background:#FDECEC;border:1px solid #F3C6C6;border-radius:16px;padding:11px 14px;font-size:12.5px;color:#B23">' + esc(e.message || 'مش قادر أوصل للمساعد دلوقتي — جرّب تاني') + '</div>');
      });
  }
  function chatClear() { LS('yn_chat', '[]'); chatRender(); toast('اتمسحت المحادثة'); }

  /* ===== أفعال ===== */
  function pick(inp) { var f = inp.files && inp.files[0]; ST.file = f || null; var el = $('fname'); if (el) el.textContent = f ? f.name + ' · ' + (f.size / 1048576).toFixed(1) + ' ميجا' : 'مفيش ملف مختار — PDF أو صورة أو تسجيل صوتي، لحد ' + CFG.maxMB; }
  function txt(v) { ST.text = v; }
  function kind(k) { ST.kinds[k] = ST.kinds[k] ? 0 : 1; hub(); }
  function lessonPick(v) { ST.lesson = v; hub(); }
  function scope(k) { ST.scope = k; if (k === 'book') ST.lesson = '__bag'; hub(); }
  function tab(k) { ST.tab = k; result(); }
  function ans(el, oi, right) {
    el.style.background = oi === right ? '#E8F6EE' : '#FDECEC';
    el.style.borderColor = oi === right ? '#1B6E3C' : '#B23';
  }
  function save() {
    if (!ST.res) return toast('مفيش نتيجة');
    if (!ST.lesson) return toast('اختار الدرس أو شنطتي الأول');
    saveItem(ST.lesson, ST.tab, ST.res[ST.tab], (ST.scope === 'book' ? 'كتاب · ' : '') + (ST.file ? ST.file.name : 'نص'));
    toast(ST.lesson === '__bag' ? 'اتحفظ في شنطتي ✓' : 'اتحفظ في الدرس ✓'); hub();
  }
  function saveAll() {
    if (!ST.res) return;
    if (!ST.lesson) return toast('اختار الدرس أو شنطتي الأول');
    Object.keys(ST.res).forEach(function (k) { if (ST.res[k]) saveItem(ST.lesson, k, ST.res[k], ST.file ? ST.file.name : 'نص'); });
    toast(ST.lesson === '__bag' ? 'اتحفظ كله في شنطتي ✓' : 'اتحفظ كله ✓'); hub();
  }
  function open(id) {
    var arr = items()[ST.lesson] || [];
    var it = arr.filter(function (x) { return x.id === id; })[0]; if (!it) return;
    ST.res = {}; ST.res[it.kind] = it.data; ST.tab = it.kind; result();
  }
  function del(id) { dropItem(ST.lesson, id); hub(); }
  function saveCfg() {
    CFG.endpoint = ($('ep') || {}).value || CFG.endpoint;
    CFG.model = ($('mdl') || {}).value || CFG.model;
    LS('yn_ai_ep', CFG.endpoint); LS('yn_ai_model', CFG.model);
    toast('اتحفظ ✓');
  }
  function testCfg() {
    saveCfg();
    var t = $('tres'); if (t) t.innerHTML = '<span style="color:var(--mut)">بنجرب…</span>';
    fetch(CFG.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ping: 1, model: CFG.model }) })
      .then(function (r) { return r.text().then(function (x) { var j; try { j = JSON.parse(x); } catch (e) { j = { raw: x }; } if (!r.ok) throw new Error(j.error || ('خطأ ' + r.status)); return j; }); })
      .then(function (j) { if (t) t.innerHTML = '<span style="color:#1B6E3C">السيرفر شغال ✓ ' + esc(j.model || '') + '</span>'; })
      .catch(function (e) { if (t) t.innerHTML = '<span style="color:#B23">مش متوصل: ' + esc(e.message) + '</span>'; });
  }

  /* ===== داخل الدرس ===== */
  function lessonExtra(i, j, k) {
    var key = i + '-' + j + '-' + k, arr = items()[key] || [];
    var host = APP;
    var box = document.createElement('div');
    box.innerHTML = '<button class="btn gh" onclick="YNAI.fromLesson(\'' + key + '\')">' + ic('spark', 18) + ' مميزات ذاكرلي (ملخص وأسئلة من ملفك)</button>' +
      (arr.length ? '<div class="card" style="margin-top:10px"><b style="font-size:13.5px">محفوظ من ذاكرلي</b>' + arr.map(function (x) {
        return '<div class="row" style="margin-top:6px"><i>' + ic('save', 16) + '</i><div style="flex:1" onclick="YNAI.fromLesson(\'' + key + '\',\'' + x.id + '\')"><b>' + kindName(x.kind) + '</b><small>' + new Date(x.ts).toLocaleDateString('ar-EG') + '</small></div></div>';
      }).join('') + '</div>' : '');
    host.appendChild(box);
  }
  function fromLesson(key, id) {
    ST.lesson = key;
    if (id) { open(id); return; }
    hub();
  }

  window.YNAI = { maxMb2: function () { return CFG.maxMB; }, hub: hub, settings: settings, run: run, pick: pick, txt: txt, kind: kind, lessonPick: lessonPick, tab: tab, ans: ans, save: save, saveAll: saveAll, open: open, del: del, chat: chat, send: send, chatClear: chatClear, bag: bag, bagOpen: bagOpen, bagDel: bagDel, scope: scope, saveCfg: saveCfg, testCfg: testCfg, result: result, fromLesson: fromLesson, _st: ST, _cfg: CFG };

  /* ربط الشاشات القديمة بالجديدة */
  YN.assistant = function () { hub(); };
  YN.summary = function () { ST.kinds = { summary: 1 }; hub(); };
  YN.mind = function () { ST.kinds = { mindmap: 1 }; hub(); };
  YN.voice = function () { ST.kinds = { summary: 1 }; hub(); };
  YN.aiScreen = function () { hub(); };
  YN.videos = function () { if (window.YNS && YNS.studio) YNS.studio(); else hub(); };
  window.YN = YN;
  if (window.YNX) window.YNX.needKey = function () { settings(); };

  /* نضيف زرار مميزات ذاكرلي جوه كل درس */
  YN.assistant = chat;
  var oldLesson = YN.lesson;
  if (typeof oldLesson === 'function') {
    YN.lesson = function (i, j, k) { oldLesson(i, j, k); try { lessonExtra(i, j, k); } catch (e) {} };
  }
})();
