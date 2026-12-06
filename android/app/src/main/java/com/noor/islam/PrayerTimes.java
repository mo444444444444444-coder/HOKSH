package com.noor.islam;

import java.util.Calendar;
import java.util.TimeZone;

/** حساب مواقيت الصلاة محليًا داخل التطبيق (بلا إنترنت وبلا سيرفر). */
final class PrayerTimes {

    static final String[] NAMES = {"الفجر", "الشروق", "الظهر", "العصر", "المغرب", "العشاء"};

    // فهارس الأذان (الشروق ليس أذانًا)
    static final int FAJR = 0, SUNRISE = 1, DHUHR = 2, ASR = 3, MAGHRIB = 4, ISHA = 5;

    private PrayerTimes() {}

    static double dtr(double d) { return d * Math.PI / 180.0; }
    static double rtd(double r) { return r * 180.0 / Math.PI; }
    static double sin(double d) { return Math.sin(dtr(d)); }
    static double cos(double d) { return Math.cos(dtr(d)); }
    static double tan(double d) { return Math.tan(dtr(d)); }
    static double arcsin(double x) { return rtd(Math.asin(Math.max(-1, Math.min(1, x)))); }
    static double arccot(double x) { return rtd(Math.atan(1.0 / x)); }
    static double fixAngle(double a) { a = a - 360.0 * Math.floor(a / 360.0); return a < 0 ? a + 360.0 : a; }
    static double fixHour(double a) { a = a - 24.0 * Math.floor(a / 24.0); return a < 0 ? a + 24.0 : a; }

    private static double julian(int y, int m, int d) {
        if (m <= 2) { y -= 1; m += 12; }
        double a = Math.floor(y / 100.0);
        double b = 2 - a + Math.floor(a / 4.0);
        return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + b - 1524.5;
    }

    /** declination (deg) و equation of time (hours) — نفس معادلات PrayTimes. */
    private static double[] sunPosition(double jd) {
        double D = jd - 2451545.0;
        double g = fixAngle(357.529 + 0.98560028 * D);
        double q = fixAngle(280.459 + 0.98564736 * D);
        double L = fixAngle(q + 1.915 * sin(g) + 0.020 * sin(2 * g));
        double e = 23.439 - 0.00000036 * D;
        double RA = fixHour(rtd(Math.atan2(cos(e) * sin(L), cos(L))) / 15.0);
        double decl = arcsin(sin(e) * sin(L));
        double eqt = q / 15.0 - RA;
        return new double[]{decl, eqt};
    }

    /** زمن الزاوية (ساعات) لارتفاع شمس معيّن. NaN لو تعذّر الحساب. */
    private static double timeAngle(double angle, double lat, double dec) {
        double c = (-sin(angle) - sin(lat) * sin(dec)) / (cos(lat) * cos(dec));
        if (c > 1.0 || c < -1.0) return Double.NaN;
        return rtd(Math.acos(c)) / 15.0;
    }

    private static double asrAngleTime(int factor, double lat, double dec) {
        double angle = -arccot(factor + tan(Math.abs(lat - dec)));
        return timeAngle(angle, lat, dec);
    }

    static double[] anglesForMethod(int method) {
        switch (method) {
            case 1:  return new double[]{18.0, 18.0, 0};    // كراتشي
            case 2:  return new double[]{15.0, 15.0, 0};    // ISNA
            case 3:  return new double[]{18.0, 17.0, 0};    // رابطة العالم الإسلامي
            case 4:  return new double[]{18.5, 0, 90};      // أم القرى (العشاء بعد المغرب 90 دقيقة)
            case 5:  return new double[]{19.5, 17.5, 0};    // الهيئة المصرية العامة للمساحة
            case 7:  return new double[]{17.7, 14.0, 0};    // طهران
            case 8:  return new double[]{19.5, 0, 90};      // الخليج
            case 9:  return new double[]{18.0, 17.5, 0};    // الكويت
            case 10: return new double[]{18.0, 0, 90};      // قطر
            case 11: return new double[]{20.0, 18.0, 0};    // سنغافورة
            case 12: return new double[]{12.0, 12.0, 0};    // فرنسا
            case 13: return new double[]{18.0, 17.0, 0};    // تركيا
            case 14: return new double[]{16.0, 15.0, 0};    // روسيا
            case 15: return new double[]{18.0, 18.0, 0};    // رؤية القمر
            case 16: return new double[]{18.2, 18.2, 0};    // دبي
            default: return new double[]{19.5, 17.5, 0};    // الافتراضي: مصر
        }
    }

    /**
     * مواقيت يوم محلي معيّن، بالساعات العشرية (٠..٢٤) بتوقيت الجهاز.
     * العنصر NaN لو تعذّر حساب وقت معيّن.
     */
    static double[] dayTimes(double lat, double lon, int method, int school,
                             int year, int month, int day, TimeZone tz) {
        double[] a = anglesForMethod(method);
        double fajrAngle = a[0], ishaAngle = a[1];
        int ishaMinutes = (int) a[2];
        int asrFactor = (school == 1) ? 2 : 1;

        Calendar cal = Calendar.getInstance(tz);
        cal.set(year, month - 1, day, 12, 0, 0);
        cal.set(Calendar.MILLISECOND, 0);
        double tzHours = tz.getOffset(cal.getTimeInMillis()) / 3600000.0;

        double jd = julian(year, month, day) - lon / (15.0 * 24.0);
        double[] sp = sunPosition(jd);
        double dec = sp[0], eqt = sp[1];

        double dhuhr = 12.0 + tzHours - lon / 15.0 - eqt;
        double riseSet = timeAngle(0.833, lat, dec);
        double[] t = new double[6];
        t[DHUHR] = dhuhr;
        t[SUNRISE] = dhuhr - riseSet;
        t[MAGHRIB] = dhuhr + riseSet;
        t[FAJR] = dhuhr - timeAngle(fajrAngle, lat, dec);
        t[ISHA] = (ishaMinutes > 0) ? (t[MAGHRIB] + ishaMinutes / 60.0)
                                    : (dhuhr + timeAngle(ishaAngle, lat, dec));
        t[ASR] = dhuhr + asrAngleTime(asrFactor, lat, dec);
        for (int i = 0; i < t.length; i++) {
            if (!Double.isNaN(t[i])) t[i] = fixHour(t[i]);
        }
        return t;
    }

    /** "05:05" من ساعات عشرية. */
    static String hhmm(double hours) {
        if (Double.isNaN(hours)) return "--:--";
        int total = (int) Math.round(hours * 60.0);
        total = ((total % 1440) + 1440) % 1440;
        int h = total / 60, m = total % 60;
        return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m;
    }
}
