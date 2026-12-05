
/* runner: يشغّل الفحص على إطار 360 ويعيد النتيجة */
(async function () {
  if (!document.getElementById('if360')) {
    var c = document.createElement('div');
    c.id = 'cover';
    c.style.cssText = 'position:fixed;inset:0;left:360px;background:#0b2118;z-index:999999';
    document.body.appendChild(c);
    var f = document.createElement('iframe');
    f.id = 'if360';
    f.style.cssText = 'position:fixed;top:0;left:0;width:360px;height:100vh;border:0;z-index:999998;background:#fff';
    document.body.appendChild(f);
  }
  var res = await window.NOOR_QA.runAll(document.getElementById('if360'), 'https://mo444444444444444-coder.github.io');
  return res.map(function (r) {
    return { p: r.page.replace('https://mo444444444444444-coder.github.io', ''), pass: r.pass.length, fail: r.fail, ms: r.ms };
  });
})();
