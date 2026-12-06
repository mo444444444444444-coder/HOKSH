package com.noor.islam;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** بعد إعادة تشغيل الجهاز يعيد جدولة أذان الصلاة. */
public class BootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent intent) {
        try {
            NoorAlarms.schedule(c);
        } catch (Throwable ignored) {
        }
    }
}
