/* يلا نذاكر — استوديو المنهج (فيديوهات) */
(function () {
  var YN = window.YN || {};
  var APP = document.getElementById('app');
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function ic(n, s) { s = s || 20; var d = { back: '<path d="M9 6l6 6-6 6"/>', play: '<path d="M8 5l11 7-11 7z"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8v4l3 2"/>' }[n] || ''; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; }
  function setNav(k) { Array.prototype.forEach.call(document.querySelectorAll('.nav a'), function (a) { a.className = a.getAttribute('data-k') === k ? 'on' : ''; }); }

  var VIDS = [
    { id: 'bricks-en-p1', t: 'Types of Walls and Brick Bonds — Part 1', s: 'Plasterer and Drywall Installer · Lesson 6', src: 'video/lesson-bricks-en-p1.mp4', len: '4:16', s_i: 2, u: 2, l: 9 },
    { id: 'bricks-en-p2', t: 'English and Flemish Bonds — Part 2', s: 'Plasterer and Drywall Installer · Lesson 6', src: 'video/lesson-bricks-en-p2.mp4', len: '3:01', s_i: 2, u: 2, l: 12 },
    { id: 'bricks-en-p3', t: 'The Stack and Stretcher Bonds — Part 3', s: 'Plasterer and Drywall Installer · Lesson 6', src: 'video/lesson-bricks-en-p3.mp4', len: '3:21', s_i: 2, u: 2, l: 10 },
    { id: 'bricks-en-p4', t: 'Mortar and Joints — Part 4', s: 'Plasterer and Drywall Installer · Lesson 6', src: 'video/lesson-bricks-en-p4.mp4', len: '2:48', s_i: 2, u: 2, l: 10 },
    { id: 'bricks-en-p5', t: 'Wall Thickness and Exam Questions — Part 5', s: 'Plasterer and Drywall Installer · Lesson 6', src: 'video/lesson-bricks-en-p5.mp4', len: '2:47', s_i: 2, u: 2, l: 13 },
    { id: 'bricks-en-p6', t: 'Corners and Openings — Part 6', s: 'Plasterer and Drywall Installer · Lesson 6', src: 'video/lesson-bricks-en-p6.mp4', len: '3:22', s_i: 2, u: 2, l: 11 },
    { id: 'bricks-en-p7', t: 'Water and Insulation — Part 7', s: 'Plasterer and Drywall Installer · Lesson 6', src: 'video/lesson-bricks-en-p7.mp4', len: '3:15', s_i: 2, u: 2, l: 12 },
    { id: 'bricks-en-p8', t: 'Counting Bricks for Openings — Part 8', s: 'Plasterer and Drywall Installer · Lesson 6', src: 'video/lesson-bricks-en-p8.mp4', len: '3:13', s_i: 2, u: 2, l: 12 },
    { id: 'l7-materials', t: 'Moisture and Water Insulation — Materials', s: 'Plasterer and Drywall Installer · Lesson 7', src: 'video/lesson-l7-p1.mp4', len: '2:50', s_i: 2, u: 2, l: 9 },
    { id: 'l7-steps', t: 'Moisture and Water Insulation — Steps of the Work', s: 'Plasterer and Drywall Installer · Lesson 7', src: 'video/lesson-l7-p2.mp4', len: '2:22', s_i: 2, u: 2, l: 9 },
    { id: 'l7-defects', t: 'Moisture and Water Insulation — Defects and Repair', s: 'Plasterer and Drywall Installer · Lesson 7', src: 'video/lesson-l7-p3.mp4', len: '2:21', s_i: 2, u: 2, l: 9 },
    { id: 'ict11-p1', t: 'Information and Media — Part 1: Data, Information, Knowledge', s: 'ICT · Lesson 1.1', src: 'video/lesson-ict1-p1.mp4', len: '4:01', s_i: 7, u: 0, l: 0 },
    { id: 'ict11-p2', t: 'Information and Media — Part 2: Media', s: 'ICT · Lesson 1.1', src: 'video/lesson-ict1-p2.mp4', len: '2:56', s_i: 7, u: 0, l: 0 },
    { id: 'ict11-p3', t: 'Information and Media — Part 3: Properties of Information', s: 'ICT · Lesson 1.1', src: 'video/lesson-ict1-p3.mp4', len: '2:49', s_i: 7, u: 0, l: 0 },
    { id: 'ict12-p1', t: 'Information Ethics — Part 1: Ethics and Principles', s: 'ICT · Lesson 1.2', src: 'video/lesson-ict1-2-p1.mp4', len: '2:25', s_i: 7, u: 0, l: 1 },
    { id: 'ict12-p2', t: 'Information Ethics — Part 2: Academic Honesty and Citation', s: 'ICT · Lesson 1.2', src: 'video/lesson-ict1-2-p2.mp4', len: '2:36', s_i: 7, u: 0, l: 1 },
    { id: 'ict12-p3', t: 'Information Ethics — Part 3: Digital Responsibility', s: 'ICT · Lesson 1.2', src: 'video/lesson-ict1-2-p3.mp4', len: '2:32', s_i: 7, u: 0, l: 1 },
  ];

  function studio() {
    setNav('home');
    var h = '<div class="hero"><span class="back" onclick="YN.go(YN.home)">' + ic('back', 14) + ' الرئيسية</span><h1>استوديو المنهج</h1><p style="margin:6px 0 0;font-size:12.5px;opacity:.8">اتفرج واسمع درسك — شرح وحل أسئلة</p></div>';
    if (!VIDS.length) {
      h += '<div class="card" style="text-align:center;padding:30px"><b>مفيش فيديوهات لسه</b><p style="font-size:13px;color:var(--mut);margin-top:8px">الشرح بالفيديو بيتجهز درس ورا درس.</p></div>';
    } else {
      h += VIDS.map(function (v) {
        return '<div class="card" style="margin-bottom:10px" onclick="YN.go(function(){YNS.play(\'' + v.id + '\')})">' +
          '<div style="display:flex;align-items:center;gap:12px"><span style="width:44px;height:44px;border-radius:14px;background:var(--nv);color:#fff;display:grid;place-items:center;flex:0 0 44px">' + ic('play', 18) + '</span>' +
          '<div style="flex:1;min-width:0"><b style="font-size:14px;line-height:1.45;display:block">' + esc(v.t) + '</b><small style="display:block;color:var(--mut);font-size:12px;margin-top:4px">' + esc(v.s) + ' · ' + v.len + '</small></div></div></div>';
      }).join('');
    }
    APP.innerHTML = h;
    window.scrollTo(0, 0);
  }
  function play(id) {
    var v = VIDS.filter(function (x) { return x.id === id; })[0];
    if (!v) return studio();
    setNav('home');
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YN.go(YNS.studio)">' + ic('back', 14) + ' الاستوديو</span><h1 style="font-size:17px">' + esc(v.t) + '</h1></div>' +
      '<div class="card" style="padding:0;overflow:hidden;background:#000"><video id="vplayer" controls playsinline preload="metadata" style="width:100%;display:block" src="' + v.src + '"></video></div>' +
      '<div class="card" style="margin-top:10px"><b style="font-size:14px">' + esc(v.s) + '</b>' +
      '<p style="font-size:13px;color:var(--mut);line-height:1.8;margin:8px 0 0">Part 1: what a wall is, load-bearing and partition walls, the parts of a wall, Egyptian brick size, and what bonding means. Arabic subtitles burned in.</p>' +
      '<button class="btn" onclick="YN.go(function(){YN.lesson(' + v.s_i + ',' + v.u + ',' + v.l + ')})">افتح الدرس المكتوب</button></div>';
    window.scrollTo(0, 0);
  }
  window.YNS = { studio: studio, play: play };
  YN.videos = studio;
  window.YN = YN;
})();
