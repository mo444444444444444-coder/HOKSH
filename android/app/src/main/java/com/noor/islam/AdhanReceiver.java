package com.noor.islam;

import android.app.Notification;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

/** يستقبل وقت الأذان ويظهر إشعارًا بصوت الأذان، ثم يعيد جدولة الأيام القادمة. */
public class AdhanReceiver extends BroadcastReceiver {

    @Override
    public void onReceive(Context c, Intent intent) {
        String action = intent == null ? null : intent.getAction();

        if (NoorAlarms.ACTION_REFRESH.equals(action)) {
            NoorAlarms.schedule(c);
            return;
        }
        if (!NoorAlarms.ACTION_ADHAN.equals(action)) {
            NoorAlarms.schedule(c);
            return;
        }

        int idx = intent.getIntExtra("idx", -1);
        int day = intent.getIntExtra("day", 0);
        if (idx < 0 || idx > 5 || idx == PrayerTimes.SUNRISE) {
            NoorAlarms.schedule(c);
            return;
        }

        NoorAlarms.ensureChannel(c);
        String name = PrayerTimes.NAMES[idx];
        String city = NoorAlarms.prefs(c).getString("city", "");

        Intent open = new Intent(c, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        open.putExtra("openAdhan", true);
        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) piFlags |= PendingIntent.FLAG_IMMUTABLE;
        PendingIntent content = PendingIntent.getActivity(c, 7000 + idx, open, piFlags);

        Notification.Builder b;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            b = new Notification.Builder(c, NoorAlarms.CHANNEL);
        } else {
            b = new Notification.Builder(c);
            b.setPriority(Notification.PRIORITY_HIGH);
            b.setDefaults(Notification.DEFAULT_VIBRATE);
            try {
                b.setSound(android.net.Uri.parse("android.resource://" + c.getPackageName() + "/raw/adhan_short"));
            } catch (Throwable ignored) {
            }
        }
        b.setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
                .setContentTitle("حان الآن وقت صلاة " + name)
                .setContentText(city == null || city.isEmpty()
                        ? "نور الإسلام — مواقيت الصلاة"
                        : "نور الإسلام — " + city)
                .setContentIntent(content)
                .setAutoCancel(true)
                .setWhen(System.currentTimeMillis())
                .setShowWhen(true);

        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) {
            try {
                nm.notify(100 + day * 10 + idx, b.build());
            } catch (Throwable ignored) {
            }
        }

        // إعادة الجدولة بعد كل أذان تُبقي الأيام القادمة مضبوطة
        NoorAlarms.schedule(c);
    }
}
