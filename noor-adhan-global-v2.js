/* نور الإسلام — مؤقّت الأذان العام (v2)
   يشتغل على الصفحة الرئيسية (ومنها التطبيق المثبّت) بنفس إعدادات صفحة /adhan/
   المحفوظة في localStorage تحت adhan.s. لا يحذف ولا يغيّر أي ميزة قائمة.
   حدّ المتصفح بصراحة: الصوت الكامل يشتغل والصفحة/التطبيق مفتوح أو في الخلفية
   بعد أول لمسة من الزائر (فكّ حظر الصوت). والمتصفح مقفول تمامًا لا يصل إلا
   إشعار Push من الخادم، وصوته صوت إشعارات الهاتف لا الأذان الكامل. */
(function () {
  "use strict";
  if (/\/adhan\//.test(location.pathname)) return; // صفحة الأذان عندها مؤقّتها
  var S;
  try { S = JSON.parse(localStorage.getItem("adhan.s") || "null"); } catch (e) { S = null; }
  if (!S || !(S.enabled || S.notif || S.pushOn)) return;
  var base = (document.currentScript && document.currentScript.src || location.href).replace(/[^/]*$/, "");
  var PLBL = { Fajr: "الفجر", Dhuhr: "الظهر", Asr: "العصر", Maghrib: "المغرب", Isha: "العشاء" };
  var PKEYS = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
  if (!S.prayers) S.prayers = { Fajr: true, Dhuhr: true, Asr: true, Maghrib: true, Isha: true };
  var lead = +S.lead || 0, tz = S.tz || "Africa/Cairo";

  /* نفس حساب صفحة الأذان بالحرف: فلكي محلي، الطريقة الافتراضية 5 (المصرية) */
  var D2R = Math.PI / 180, R2D = 180 / Math.PI;
  function dsin(d) { return Math.sin(d * D2R) } function dcos(d) { return Math.cos(d * D2R) }
  function dtan(d) { return Math.tan(d * D2R) } function darccos(x) { return R2D * Math.acos(x) }
  function darctan2(y, x) { return R2D * Math.atan2(y, x) } function darccot(x) { return R2D * Math.atan(1 / x) }
  function fixA(a) { return a - 360 * Math.floor(a / 360) } function fixH(a) { return a - 24 * Math.floor(a / 24) }
  function julian(y, m, d) { if (m <= 2) { y -= 1; m += 12 } var A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4); return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5 }
  function sunPos(jd) { var D = jd - 2451545, g = fixA(357.529 + 0.98560028 * D), q = fixA(280.459 + 0.98564736 * D); var L = fixA(q + 1.915 * dsin(g) + 0.02 * dsin(2 * g)), e = 23.439 - 0.00000036 * D; var RA = darctan2(dcos(e) * dsin(L), dcos(L)) / 15; return { dec: R2D * Math.asin(dsin(e) * dsin(L)), eqt: q / 15 - fixH(RA) } }
  var MP = { 5: [19.5, 17.5, 0], 4: [18.5, 0, 90], 3: [18, 17, 0], 2: [15, 15, 0], 1: [18, 18, 0], 8: [19.5, 0, 90], 9: [18, 17.5, 0], 10: [18, 0, 90], 13: [18, 17, 0], 7: [17.7, 14, 0], 12: [12, 12, 0], 16: [18.2, 18.2, 0], 18: [18, 18, 0], 19: [18, 17, 0], 21: [19, 17, 0] };
  function tzOff(tzn, date) {
    try {
      var p = {}; new Intl.DateTimeFormat("en-GB", { timeZone: tzn, hour12: false, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(date).forEach(function (x) { p[x.type] = x.value });
      return Math.round((Date.UTC(+p.year, +p.month - 1, +p.day, (+p.hour) % 24, +p.minute, +p.second) - date.getTime()) / 900000) / 4;
    } catch (e) { return -new Date().getTimezoneOffset() / 60 }
  }
  function computeTimes(y, mo, d, lat, lng, tzn, method, school) {
    var mp = MP[method] || MP[5], fa = mp[0], ia = mp[1], ii = mp[2], af = (school === 1 ? 2 : 1);
    var tzH = tzOff(tzn, new Date(Date.UTC(y, mo - 1, d, 12, 0, 0)));
    var jd = julian(y, mo, d) - lng / (15 * 24);
    var t = { fajr: 5, sunrise: 6, dhuhr: 12, asr: 13, maghrib: 18, isha: 18 };
    function midDay(tt) { return fixH(12 - sunPos(jd + tt).eqt) }
    function ang(angle, tt, dir) { var dec = sunPos(jd + tt).dec, noon = midDay(tt); var c = (-dsin(angle) - dsin(dec) * dsin(lat)) / (dcos(dec) * dcos(lat)); c = Math.max(-1, Math.min(1, c)); var dt2 = 1 / 15 * darccos(c); return noon + (dir < 0 ? -dt2 : dt2) }
    function asrT(tt) { var dec = sunPos(jd + tt).dec, a = -darccot(af + dtan(Math.abs(lat - dec))); return ang(a, tt, 1) }
    for (var i = 0; i < 2; i++) {
      var p = { fajr: t.fajr / 24, sunrise: t.sunrise / 24, dhuhr: t.dhuhr / 24, asr: t.asr / 24, maghrib: t.maghrib / 24, isha: t.isha / 24 };
      t.fajr = ang(fa, p.fajr, -1); t.sunrise = ang(0.833, p.sunrise, -1); t.dhuhr = midDay(p.dhuhr); t.asr = asrT(p.asr);
      t.maghrib = ang(0.833, p.maghrib, 1); t.isha = (ii > 0 ? (t.maghrib + ii / 60) : ang(ia, p.isha, 1));
    }
    var nm = { fajr: "Fajr", sunrise: "Sunrise", dhuhr: "Dhuhr", asr: "Asr", maghrib: "Maghrib", isha: "Isha" }, out = {};
    for (var k in t) {
      var h = fixH(t[k] + tzH - lng / 15), mn = Math.round(h * 60); if (mn >= 1440) mn -= 1440; if (mn < 0) mn += 1440;
      out[nm[k]] = mn * 60; // ثوانٍ من منتصف الليل بتوقيت المكان
    }
    return out;
  }
  function nowIn(z) {
    try {
      var p = {}; new Intl.DateTimeFormat("en-GB", { timeZone: z, hour12: false, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value });
      return { y: +p.year, mo: +p.month, d: +p.day, s: (+p.hour % 24) * 3600 + +p.minute * 60 + +p.second };
    } catch (e) { var n = new Date(); return { y: n.getFullYear(), mo: n.getMonth() + 1, d: n.getDate(), s: n.getHours() * 3600 + n.getMinutes() * 60 + n.getSeconds() }; }
  }

  /* قفل منع التكرار المشترك مع صفحة الأذان وأي تبويب آخر */
  function claim(id) {
    try {
      var m = JSON.parse(localStorage.getItem("adhan.fired") || "{}"), now = Date.now();
      for (var k in m) if (now - m[k] > 2 * 864e5) delete m[k];
      if (m[id]) return false;
      m[id] = now; localStorage.setItem("adhan.fired", JSON.stringify(m)); return true;
    } catch (e) { return true; }
  }

  /* فكّ حظر الصوت عند أول لمسة/ضغطة: تجهيز عنصر الصوت وسياق الصوت */
  var audio = null, actx = null, unlocked = false;
  /* المؤذنون: العمادي محفوظ على الموقع (ملكية عامة)، والباقي من مشغّل
     AlAdhan الرسمي (aladhan.com/download-adhans). لو النت قطع أو الملف
     اتحظر، البديل المحلي يشتغل تلقائيًا فالأذان ما يضيعش. */
  var MUEZZIN = {
    full: "adhan/adhan-full.mp3", short: "adhan/adhan-short.mp3",
    alafasy: "https://cdn.aladhan.com/audio/adhans/a9.mp3",
    nafees: "https://cdn.aladhan.com/audio/adhans/a1.mp3",
    zahrani: "https://cdn.aladhan.com/audio/adhans/a11-mansour-al-zahrani.mp3"
  };
  function soundSrc() {
    var u = MUEZZIN[S.sound] || MUEZZIN.full;
    return /^https:/.test(u) ? u : base + u;
  }
  function localSrc() { return base + "adhan/adhan-full.mp3"; }
  function unlock() {
    if (unlocked) return; unlocked = true;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended") actx.resume();
    } catch (e) {}
    if (S.sound !== "tone") {
      try {
        audio = audio || new Audio();
        audio.preload = "auto"; if (audio.src !== soundSrc()) audio.src = soundSrc();
        audio.load();
      } catch (e) {}
    }
  }
  ["pointerdown", "touchend", "keydown"].forEach(function (ev) {
    document.addEventListener(ev, unlock, { once: true, passive: true });
  });

  function tone() {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended") actx.resume();
      [660, 880, 1100].forEach(function (f, i) {
        var o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * 0.42;
        o.type = "sine"; o.frequency.value = f; o.connect(g); g.connect(actx.destination);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.15, t + 0.06);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 2);
        o.start(t); o.stop(t + 2.05);
      });
    } catch (e) {}
  }
  function notify(title, body, tag, prayer) {
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    var opts = { body: body, icon: base + "icon.svg", badge: base + "icon.svg", tag: tag, renotify: true, requireInteraction: true, vibrate: [200, 100, 200, 100, 300], data: { url: base + "adhan/?adhan=1&p=" + (prayer || "") } };
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) {
        navigator.serviceWorker.getRegistration(base).then(function (r) {
          if (r) r.showNotification(title, opts); else new Notification(title, opts);
        }).catch(function () { try { new Notification(title, opts); } catch (e) {} });
      } else new Notification(title, opts);
    } catch (e) { try { new Notification(title, opts); } catch (_) {} }
  }
  var bar = null, barTitle = null, barPlay = null;
  function showBar(key, blocked) {
    try {
      if (!bar) {
        bar = document.createElement("div");
        bar.setAttribute("role", "alert");
        bar.style.cssText = "position:fixed;inset-inline:0;bottom:calc(86px + env(safe-area-inset-bottom,0px));" +
          "margin-inline:auto;width:min(92vw,430px);z-index:2147483000;display:flex;align-items:center;gap:8px;" +
          "background:linear-gradient(160deg,#0b3a2c,#07271e);color:#fdf6e3;border:1px solid rgba(232,207,143,.65);" +
          "border-radius:18px;padding:12px 14px;box-shadow:0 16px 40px rgba(0,0,0,.45);font-family:inherit";
        barTitle = document.createElement("b");
        barTitle.style.cssText = "flex:1;min-width:0;font-size:16px;line-height:1.5";
        barPlay = document.createElement("button");
        barPlay.type = "button"; barPlay.textContent = "▶ شغّل الأذان";
        var mute = document.createElement("button");
        mute.type = "button"; mute.textContent = "🔇 كتم";
        var stop = document.createElement("button");
        stop.type = "button"; stop.textContent = "■ إيقاف";
        [barPlay, mute, stop].forEach(function (b) {
          b.style.cssText = "font:inherit;font-size:14px;font-weight:800;padding:10px 12px;border-radius:999px;" +
            "border:1px solid rgba(232,207,143,.6);background:rgba(255,255,255,.08);color:#f3dfae;cursor:pointer";
        });
        barPlay.style.background = "linear-gradient(135deg,#e8cf8f,#c9a24b)";
        barPlay.style.color = "#071a2e";
        barPlay.addEventListener("click", function () { unlock(); playNow(bar.dataset.key); });
        mute.addEventListener("click", function () { stopAudio(); hideBar(); });
        stop.addEventListener("click", function () { stopAudio(); hideBar(); });
        bar.appendChild(barTitle); bar.appendChild(barPlay);
        bar.appendChild(mute); bar.appendChild(stop);
        document.body.appendChild(bar);
      }
      bar.dataset.key = key;
      barTitle.textContent = "🕌 حان أذان " + PLBL[key];
      barPlay.style.display = blocked ? "" : "none";
      bar.style.display = "flex";
    } catch (e) {}
  }
  function hideBar() { if (bar) bar.style.display = "none"; }
  function stopAudio() {
    try { if (audio) { audio.pause(); audio.currentTime = 0; } } catch (e) {}
    if (navigator.vibrate) try { navigator.vibrate(0); } catch (e) {}
  }
  function playNow(key) {
    if (S.sound === "tone") { tone(); showBar(key, false); setTimeout(hideBar, 5000); return; }
    try {
      audio = audio || new Audio();
      audio.onended = hideBar;
      if (audio.src !== soundSrc()) audio.src = soundSrc();
      audio.currentTime = 0;
      var pr = audio.play();
      showBar(key, false);
      if (pr && pr.catch) pr.catch(function () {
        if (audio.src !== localSrc()) {
          audio.src = localSrc();
          var pr2 = audio.play();
          if (pr2 && pr2.catch) pr2.catch(function () { showBar(key, true); });
        } else showBar(key, true);
      });
    } catch (e) { showBar(key, true); }
  }
  function fireAdhan(key) {
    notify("أذان " + PLBL[key], "حان الآن موعد أذان " + PLBL[key] + " — " + (S.name || ""), "adhan-" + key, key);
    if (navigator.vibrate) try { navigator.vibrate([180, 120, 180]); } catch (e) {}
    playNow(key);
  }

  var timer = null;
  function events() {
    var n = nowIn(tz), out = [];
    [0, 1].forEach(function (add) {
      var dt = new Date(Date.UTC(n.y, n.mo - 1, n.d + add));
      var t = computeTimes(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate(), S.lat, S.lon, tz, S.method, S.school);
      PKEYS.forEach(function (k) {
        if (S.prayers[k] === false) return;
        var at = t[k] + add * 86400;
        out.push({ kind: "adhan", key: k, at: at, id: "af" + dt.getUTCFullYear() + "-" + (dt.getUTCMonth() + 1) + "-" + dt.getUTCDate() + k });
        if (lead > 0) out.push({ kind: "lead", key: k, at: at - lead * 60, id: dt.getUTCFullYear() + "-" + (dt.getUTCMonth() + 1) + "-" + dt.getUTCDate() + k + lead });
      });
    });
    return { n: n, list: out.sort(function (a, b) { return a.at - b.at; }) };
  }
  function check() {
    var ev = events(), n = ev.n, next = null;
    for (var i = 0; i < ev.list.length; i++) {
      var e = ev.list[i];
      /* نافذة التقاط ١٠ دقائق: لو التبويب كان مجمّدًا ورجع، يرن مرة واحدة بدل ما يضيع */
      if (n.s >= e.at && n.s < e.at + 600) {
        if (claim(e.id)) {
          if (e.kind === "adhan") fireAdhan(e.key);
          else notify("اقترب أذان " + PLBL[e.key], "بعد " + lead + " دقيقة — " + (S.name || ""), "lead-" + e.key, e.key);
        }
      } else if (e.at > n.s && !next) next = e;
    }
    if (timer) clearTimeout(timer);
    var wait = next ? Math.min((next.at - n.s) * 1000 + 250, 2147483647) : 3600000;
    timer = setTimeout(check, Math.max(wait, 1000));
  }
  check();
  setInterval(check, 20000); // شبكة أمان ضد تجميد/تأخير المؤقّتات في الخلفية
  document.addEventListener("visibilitychange", function () { if (!document.hidden) check(); });
  window.addEventListener("pageshow", check);
  window.addEventListener("focus", check);
  window.addEventListener("online", check);
})();
