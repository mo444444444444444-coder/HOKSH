// نور الإسلام — مرسِل إشعارات الأذان (Supabase Edge Function: adhan-push)
// يُستدعى كل دقيقة من pg_cron. يحسب المواقيت بنفس خوارزمية صفحة /adhan/
// (فلكي محلي، الطريقة الافتراضية 5 الهيئة المصرية) ويرسل Push عند وقت
// الأذان وقبله بـ lead دقيقة إن اختارها الزائر.
//
// الأسرار المطلوبة في Edge Functions > Secrets (لا تُكتب في الكود أبدًا):
//   VAPID_PUBLIC_KEY   — يجب أن يطابق NOOR_VAPID في adhan/index.html
//   VAPID_PRIVATE_KEY  — المفتاح الخاص المقابل؛ لو ضاع، ولّد زوجًا جديدًا
//                        وحدّث NOOR_VAPID في الصفحة بنفس الدفعة
//   VAPID_SUBJECT      — mailto: أو رابط الموقع
//   CRON_SECRET        — سرّ مشترك مع جدولة pg_cron
// SUPABASE_URL و SUPABASE_SERVICE_ROLE_KEY يوفّرهما Supabase تلقائيًا.
//
// حدّ المنصة بصراحة: الـ Push يوصل والمتصفح مقفول، لكن صوته صوت إشعارات
// الهاتف لا الأذان الكامل؛ الضغط على الإشعار يفتح شاشة الأذان بصوتها.

import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const PLBL: Record<string, string> = {
  Fajr: "الفجر", Dhuhr: "الظهر", Asr: "العصر", Maghrib: "المغرب", Isha: "العشاء",
};
const PKEYS = Object.keys(PLBL);
const SITE = "https://mo444444444444444-coder.github.io/HOKSH/";

/* نفس حساب الصفحة بالحرف */
const D2R = Math.PI / 180, R2D = 180 / Math.PI;
const dsin = (d: number) => Math.sin(d * D2R);
const dcos = (d: number) => Math.cos(d * D2R);
const dtan = (d: number) => Math.tan(d * D2R);
const darccos = (x: number) => R2D * Math.acos(x);
const darctan2 = (y: number, x: number) => R2D * Math.atan2(y, x);
const darccot = (x: number) => R2D * Math.atan(1 / x);
const fixA = (a: number) => a - 360 * Math.floor(a / 360);
const fixH = (a: number) => a - 24 * Math.floor(a / 24);
function julian(y: number, m: number, d: number) {
  if (m <= 2) { y -= 1; m += 12; }
  const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
}
function sunPos(jd: number) {
  const D = jd - 2451545, g = fixA(357.529 + 0.98560028 * D), q = fixA(280.459 + 0.98564736 * D);
  const L = fixA(q + 1.915 * dsin(g) + 0.02 * dsin(2 * g)), e = 23.439 - 0.00000036 * D;
  const RA = darctan2(dcos(e) * dsin(L), dcos(L)) / 15;
  return { dec: R2D * Math.asin(dsin(e) * dsin(L)), eqt: q / 15 - fixH(RA) };
}
const MP: Record<number, number[]> = {
  5: [19.5, 17.5, 0], 4: [18.5, 0, 90], 3: [18, 17, 0], 2: [15, 15, 0],
  1: [18, 18, 0], 8: [19.5, 0, 90], 9: [18, 17.5, 0], 10: [18, 0, 90],
  13: [18, 17, 0], 7: [17.7, 14, 0], 12: [12, 12, 0], 16: [18.2, 18.2, 0],
  18: [18, 18, 0], 19: [18, 17, 0], 21: [19, 17, 0],
};
function tzOff(tzn: string, date: Date) {
  try {
    const p: Record<string, string> = {};
    new Intl.DateTimeFormat("en-GB", {
      timeZone: tzn, hour12: false, year: "numeric", month: "2-digit",
      day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit",
    }).formatToParts(date).forEach((x) => { p[x.type] = x.value; });
    return Math.round((Date.UTC(+p.year, +p.month - 1, +p.day, (+p.hour) % 24, +p.minute, +p.second) - date.getTime()) / 900000) / 4;
  } catch { return 2; }
}
function computeTimes(y: number, mo: number, d: number, lat: number, lng: number,
                      tzn: string, method: number, school: number) {
  const mp = MP[method] || MP[5], fa = mp[0], ia = mp[1], ii = mp[2], af = school === 1 ? 2 : 1;
  const tzH = tzOff(tzn, new Date(Date.UTC(y, mo - 1, d, 12)));
  const jd = julian(y, mo, d) - lng / (15 * 24);
  const t: Record<string, number> = { fajr: 5, sunrise: 6, dhuhr: 12, asr: 13, maghrib: 18, isha: 18 };
  const midDay = (tt: number) => fixH(12 - sunPos(jd + tt).eqt);
  const ang = (angle: number, tt: number, dir: number) => {
    const dec = sunPos(jd + tt).dec, noon = midDay(tt);
    let c = (-dsin(angle) - dsin(dec) * dsin(lat)) / (dcos(dec) * dcos(lat));
    c = Math.max(-1, Math.min(1, c));
    const dt2 = 1 / 15 * darccos(c);
    return noon + (dir < 0 ? -dt2 : dt2);
  };
  const asrT = (tt: number) => {
    const dec = sunPos(jd + tt).dec;
    return ang(-darccot(af + dtan(Math.abs(lat - dec))), tt, 1);
  };
  for (let i = 0; i < 2; i++) {
    const p = { fajr: t.fajr / 24, sunrise: t.sunrise / 24, dhuhr: t.dhuhr / 24, asr: t.asr / 24, maghrib: t.maghrib / 24, isha: t.isha / 24 };
    t.fajr = ang(fa, p.fajr, -1); t.sunrise = ang(0.833, p.sunrise, -1);
    t.dhuhr = midDay(p.dhuhr); t.asr = asrT(p.asr);
    t.maghrib = ang(0.833, p.maghrib, 1);
    t.isha = ii > 0 ? t.maghrib + ii / 60 : ang(ia, p.isha, 1);
  }
  const nm: Record<string, string> = { fajr: "Fajr", sunrise: "Sunrise", dhuhr: "Dhuhr", asr: "Asr", maghrib: "Maghrib", isha: "Isha" };
  const out: Record<string, number> = {};
  for (const k in t) {
    let mn = Math.round(fixH(t[k] + tzH - lng / 15) * 60);
    if (mn >= 1440) mn -= 1440;
    if (mn < 0) mn += 1440;
    out[nm[k]] = mn * 60;
  }
  return out;
}
function nowIn(z: string) {
  const p: Record<string, string> = {};
  new Intl.DateTimeFormat("en-GB", {
    timeZone: z, hour12: false, year: "numeric", month: "2-digit",
    day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit",
  }).formatToParts(new Date()).forEach((x) => { p[x.type] = x.value; });
  return { y: +p.year, mo: +p.month, d: +p.day, s: (+p.hour % 24) * 3600 + +p.minute * 60 + +p.second };
}

Deno.serve(async (req) => {
  const secret = Deno.env.get("CRON_SECRET");
  if (!secret || req.headers.get("x-cron-secret") !== secret) {
    return new Response("forbidden", { status: 403 });
  }
  webpush.setVapidDetails(
    Deno.env.get("VAPID_SUBJECT") || SITE,
    Deno.env.get("VAPID_PUBLIC_KEY")!,
    Deno.env.get("VAPID_PRIVATE_KEY")!,
  );
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: subs, error } = await db.from("adhan_subscriptions").select("*");
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });

  let sent = 0, skipped = 0, gone = 0;
  for (const sub of subs ?? []) {
    const tz = sub.tz || "Africa/Cairo";
    const n = nowIn(tz);
    const times = computeTimes(n.y, n.mo, n.d, sub.lat, sub.lon, tz, sub.method, sub.school);
    const prayers: string[] = (sub.prayers?.length ? sub.prayers : PKEYS).filter((k: string) => PKEYS.includes(k));
    for (const k of prayers) {
      const events = [{ at: times[k], kind: "adhan" }];
      if (sub.lead > 0) events.push({ at: times[k] - sub.lead * 60, kind: "lead" });
      for (const ev of events) {
        // نافذة دقيقتين: الجدولة كل دقيقة، والسجل يمنع التكرار
        if (n.s < ev.at || n.s >= ev.at + 120) continue;
        const eventId = `${n.y}-${n.mo}-${n.d}-${k}-${ev.kind}`;
        const { error: dupErr } = await db.from("adhan_sent")
          .insert({ endpoint: sub.endpoint, event_id: eventId });
        if (dupErr) { skipped++; continue; }
        const payload = JSON.stringify({
          title: ev.kind === "adhan" ? `أذان ${PLBL[k]}` : `اقترب أذان ${PLBL[k]}`,
          body: ev.kind === "adhan"
            ? `حان الآن موعد أذان ${PLBL[k]} — ${sub.city || ""}`
            : `بعد ${sub.lead} دقيقة — ${sub.city || ""}`,
          tag: `adhan-${k}`, prayer: k,
          url: `${SITE}adhan/?adhan=1&p=${k}`,
        });
        try {
          await webpush.sendNotification(
            { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
            payload, { TTL: 600, urgency: "high" },
          );
          sent++;
        } catch (e: any) {
          if (e?.statusCode === 404 || e?.statusCode === 410) {
            await db.from("adhan_subscriptions").delete().eq("endpoint", sub.endpoint);
            gone++;
          }
        }
      }
    }
  }
  return Response.json({ ok: true, subs: subs?.length ?? 0, sent, skipped, gone });
});
