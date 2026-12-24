/* يلا نذاكر — توحيد لغة كل مادة (عربي/إنجليزي) */
(function () {
  /* المواد الإنجليزية: اسمها ودروسها وملخصاتها كلها إنجليزي */
  var EN_SUBJECTS = [0, 1, 2, 3, 8];
  var AR = {};
  function apply() {
    var S = window.S; if (!S) return;
    /* اسم المادة بلغتها + منع الملخص العربي في المواد الإنجليزية */
    EN_SUBJECTS.forEach(function (i) {
      var s = S[i]; if (!s) return;
      if (s.n) s.ar = s.n;
      s.u.forEach(function (u, j) {
        u.l.forEach(function (l, k) {
          try { delete window.BSUM[i + '-' + j + '-' + k]; } catch (e) {}
        });
      });
    });
    Object.keys(AR).forEach(function (si) {
      var s = S[+si], cfg = AR[si]; if (!s) return;
      s.u.forEach(function (u, j) {
        if (cfg.units[j]) u.n = cfg.units[j];
        u.l.forEach(function (l, k) {
          var t = cfg.lessons[j + ',' + k];
          if (t) l[0] = t;
        });
      });
    });
  }
  if (window.S && window.S.length) apply();
  else { var t = 0; var iv = setInterval(function () { if (window.S && window.S.length) { apply(); clearInterval(iv); } else if ((t += 200) > 15000) clearInterval(iv); }, 200); }
  window.YNLang = { apply: apply };
})();
