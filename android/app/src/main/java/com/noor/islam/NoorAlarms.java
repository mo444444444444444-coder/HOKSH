package com.noor.islam;

import android.app.AlarmManager;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.media.AudioAttributes;
import android.net.Uri;
import android.os.Build;

import java.util.Calendar;
import java.util.TimeZone;

/** جدولة أذان الصلاة محليًا عبر AlarmManager — بلا إنترنت وبلا سيرفر وبلا جوجل. */
final class NoorAlarms {

    static final String PREFS = "noor_adhan";
    static final String CHANNEL = "adhan";
    static final String ACTION_ADHAN = "com.noor.islam.action.ADHAN";
    static final String ACTION_REFRESH = "com.noor.islam.action.REFRESH";

    private static final int DAYS_AHEAD = 3;

    private NoorAlarms() {}

    static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    static void save(Context c, double lat, double lon, String city, int method, int school) {
        prefs(c).edit()
                .putFloat("lat", (float) lat)
                .putFloat("lon", (float) lon)
                .putString("city", city == null ? "" : city)
                .putInt("method", method)
                .putInt("school", school)
                .apply();
    }

    static boolean hasSettings(Context c) {
        return prefs(c).contains("lat");
    }

    /** قناة الإشعارات بصوت الأذان المرفق داخل التطبيق. */
    static void ensureChannel(Context c) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        if (nm.getNotificationChannel(CHANNEL) != null) return;

        NotificationChannel ch = new NotificationChannel(
                CHANNEL, "أذان الصلاة", NotificationManager.IMPORTANCE_HIGH);
        ch.setDescription("إشعار صوتي بوقت كل صلاة، محسوب داخل التطبيق.");
        ch.enableVibration(true);
        ch.setVibrationPattern(new long[]{0, 400, 250, 400});
        ch.setShowBadge(true);
        try {
            Uri sound = Uri.parse("android.resource://" + c.getPackageName() + "/raw/adhan_short");
            AudioAttributes attrs = new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_ALARM)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                    .build();
            ch.setSound(sound, attrs);
        } catch (Throwable ignored) {
        }
        nm.createNotificationChannel(ch);
    }

    private static PendingIntent adhanIntent(Context c, int requestCode, int idx, int dayOffset) {
        Intent i = new Intent(c, AdhanReceiver.class);
        i.setAction(ACTION_ADHAN);
        i.putExtra("idx", idx);
        i.putExtra("day", dayOffset);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) flags |= PendingIntent.FLAG_IMMUTABLE;
        return PendingIntent.getBroadcast(c, requestCode, i, flags);
    }

    private static PendingIntent refreshIntent(Context c) {
        Intent i = new Intent(c, AdhanReceiver.class);
        i.setAction(ACTION_REFRESH);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) flags |= PendingIntent.FLAG_IMMUTABLE;
        return PendingIntent.getBroadcast(c, 9999, i, flags);
    }

    static void cancelAll(Context c) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        for (int day = 0; day < DAYS_AHEAD + 4; day++) {
            for (int idx = 0; idx < 6; idx++) {
                am.cancel(adhanIntent(c, day * 10 + idx, idx, day));
            }
        }
    }

    /** يجدول أذان الأيام القادمة (اليوم + يومان) من المواقيت المحسوبة محليًا. */
    static void schedule(Context c) {
        ensureChannel(c);
        SharedPreferences p = prefs(c);
        if (!p.contains("lat")) return;

        double lat = p.getFloat("lat", 31.1325f);
        double lon = p.getFloat("lon", 33.8033f);
        int method = p.getInt("method", 5);
        int school = p.getInt("school", 0);

        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;

        TimeZone tz = TimeZone.getDefault();
        long now = System.currentTimeMillis();
        cancelAll(c);

        Calendar cal = Calendar.getInstance(tz);
        for (int day = 0; day < DAYS_AHEAD; day++) {
            cal.setTimeInMillis(now);
            cal.add(Calendar.DAY_OF_MONTH, day);
            int y = cal.get(Calendar.YEAR);
            int mo = cal.get(Calendar.MONTH) + 1;
            int d = cal.get(Calendar.DAY_OF_MONTH);

            double[] t = PrayerTimes.dayTimes(lat, lon, method, school, y, mo, d, tz);
            for (int idx = 0; idx < 6; idx++) {
                if (idx == PrayerTimes.SUNRISE) continue; // الشروق ليس أذانًا
                if (Double.isNaN(t[idx])) continue;
                Calendar at = Calendar.getInstance(tz);
                at.clear();
                at.set(y, mo - 1, d, 0, 0, 0);
                long millis = at.getTimeInMillis() + Math.round(Math.ceil(t[idx] * 60.0) * 60000.0);
                if (millis <= now + 5000L) continue;

                PendingIntent pi = adhanIntent(c, day * 10 + idx, idx, day);
                try {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && !am.canScheduleExactAlarms()) {
                        am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, millis, pi);
                    } else {
                        am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, millis, pi);
                    }
                } catch (Throwable e) {
                    try { am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, millis, pi); } catch (Throwable ignored) {}
                }
            }
        }

        // تحديث يومي بعد منتصف الليل لضمان استمرار الجدولة
        Calendar next = Calendar.getInstance(tz);
        next.add(Calendar.DAY_OF_MONTH, 1);
        next.set(Calendar.HOUR_OF_DAY, 0);
        next.set(Calendar.MINUTE, 15);
        next.set(Calendar.SECOND, 0);
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && !am.canScheduleExactAlarms()) {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, next.getTimeInMillis(), refreshIntent(c));
            } else {
                am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, next.getTimeInMillis(), refreshIntent(c));
            }
        } catch (Throwable ignored) {
        }
    }
}
