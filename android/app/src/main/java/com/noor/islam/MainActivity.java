package com.noor.islam;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.DownloadManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.net.ConnectivityManager;
import android.net.NetworkInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.view.View;
import android.webkit.CookieManager;
import android.webkit.DownloadListener;
import android.webkit.GeolocationPermissions;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.widget.Toast;

import org.json.JSONObject;

/** نور الإسلام — تطبيق مستقل يعرض الموقع داخل WebView بملء الشاشة، بلا أي واجهة متصفح. */
public class MainActivity extends Activity {

    private static final String START_URL = "https://mo444444444444444-coder.github.io/HOKSH/";
    private static final String HOST = "mo444444444444444-coder.github.io";

    /** صفحة احتياطية تظهر لو أول فتح حصل من غير إنترنت. */
    private static final String OFFLINE_HTML =
        "<!doctype html><html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"utf-8\">"
      + "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">"
      + "<style>html,body{margin:0;height:100%;background:#043927;color:#f7f1dd;"
      + "font-family:system-ui,-apple-system,'Segoe UI',Tahoma,sans-serif}"
      + "body{display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box}"
      + ".box{max-width:340px;text-align:center}.c{font-size:54px;line-height:1;color:#e9c85c}"
      + "h1{font-size:20px;margin:14px 0 8px}p{font-size:14px;line-height:1.8;color:#cfe3d8;margin:0 0 18px}"
      + "button{background:linear-gradient(135deg,#e9c85c,#d4af37);color:#1b2a22;border:0;"
      + "border-radius:12px;padding:13px 22px;font-size:15px;font-weight:800;width:100%}</style></head>"
      + "<body><div class=\"box\"><div class=\"c\">\u263E</div>"
      + "<h1>لا يوجد اتصال بالإنترنت</h1>"
      + "<p>أول فتح للتطبيق محتاج إنترنت مرة واحدة بس عشان ينزّل المحتوى ويحفظه. بعد كده التطبيق يفتح من غير نت.</p>"
      + "<button onclick=\"location.href='https://mo444444444444444-coder.github.io/HOKSH/'\">حاول تاني</button>"
      + "</div></body></html>";
    private WebView web;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);

        askNotificationPermission();

        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setUseWideViewPort(true);
        s.setLoadWithOverviewMode(true);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setGeolocationEnabled(true);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE);
        s.setUserAgentString(s.getUserAgentString() + " NoorIslamApp/1.0");

        CookieManager.getInstance().setAcceptCookie(true);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            CookieManager.getInstance().setAcceptThirdPartyCookies(web, true);
        }

        web.addJavascriptInterface(new Bridge(), "NoorAndroid");

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                return handleUrl(req.getUrl() == null ? null : req.getUrl().toString());
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest req, android.webkit.WebResourceError err) {
                if (req != null && req.isForMainFrame()) {
                    view.loadDataWithBaseURL("about:blank", OFFLINE_HTML, "text/html", "utf-8", null);
                }
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                syncAdhanFromSite(view);
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback cb) {
                cb.invoke(origin, true, false);
            }
        });
        web.setDownloadListener(new DownloadListener() {
            @Override
            public void onDownloadStart(String url, String userAgent, String contentDisposition,
                                        String mimeType, long contentLength) {
                try {
                    DownloadManager.Request r = new DownloadManager.Request(Uri.parse(url));
                    String name = android.webkit.URLUtil.guessFileName(url, contentDisposition, mimeType);
                    r.setTitle(name);
                    r.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
                    r.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, name);
                    DownloadManager dm = (DownloadManager) getSystemService(Context.DOWNLOAD_SERVICE);
                    if (dm != null) {
                        dm.enqueue(r);
                        toast("بدأ التحميل: " + name);
                    }
                } catch (Throwable t) {
                    openExternal(url);
                }
            }
        });
        web.setBackgroundColor(0xFF043927);

        enableServiceWorker();

        // v1.1: أول تشغيل بعد أي تحديث للتطبيق يمسح كاش الـWebView القديم مرة واحدة،
        // وبعد كده التطبيق بيجيب الصفحة من الشبكة كل مرة (مش من كاش قديم).
        clearOldWebCacheOnce();

        setContentView(web);
        hideSystemUi();

        NoorAlarms.ensureChannel(this);
        if (!NoorAlarms.hasSettings(this)) {
            // افتراضي: العريش (مدينة المستخدم) حتى تُقرأ إعدادات الموقع
            NoorAlarms.save(this, 31.1325, 33.8033, "العريش", 5, 0);
        }
        NoorAlarms.schedule(this);

        if (state != null) {
            web.restoreState(state);
        } else if (getIntent() != null && getIntent().getBooleanExtra("openAdhan", false)) {
            loadFresh(START_URL + "adhan/");
        } else {
            loadFresh(START_URL);
        }
    }

    /** متصل بالإنترنت؟ */
    private boolean isOnline() {
        try {
            ConnectivityManager cm = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
            if (cm == null) return true;
            NetworkInfo ni = cm.getActiveNetworkInfo();
            return ni != null && ni.isConnected();
        } catch (Throwable t) {
            return true;
        }
    }

    /**
     * وقت وجود إنترنت: يفتح من الكاش فوراً (LOAD_DEFAULT) والويب فيو يحدّث في الخلفية،
     * فالصفحة بتظهر بسرعة بدل ما تستنى الشبكة كل مرة.
     * ولو مفيش إنترنت يفتح من الكاش المحفوظ عشان التطبيق يفضل شغال أوفلاين.
     */
    private void loadFresh(String url) {
        try {
            if (isOnline()) {
                web.getSettings().setCacheMode(WebSettings.LOAD_DEFAULT);
            } else {
                web.getSettings().setCacheMode(WebSettings.LOAD_CACHE_ELSE_NETWORK);
            }
        } catch (Throwable t) {
            // لو حصل أي خطأ نرجع للسلوك الافتراضي
            try { web.getSettings().setCacheMode(WebSettings.LOAD_DEFAULT); } catch (Throwable ignored) {}
        }
        web.loadUrl(url);
    }

    /** يمسح كاش الـWebView مرة واحدة بس بعد كل تحديث للتطبيق. */
    private void clearOldWebCacheOnce() {
        try {
            int code = 1;
            try {
                code = getPackageManager().getPackageInfo(getPackageName(), 0).versionCode;
            } catch (Throwable ignored) {}
            SharedPreferences sp = getSharedPreferences("noor_app", MODE_PRIVATE);
            if (sp.getInt("cacheClearedFor", 0) < code) {
                web.clearCache(true);
                web.clearHistory();
                sp.edit().putInt("cacheClearedFor", code).apply();
            }
        } catch (Throwable ignored) {}
    }

    /** يقرأ إعدادات المدينة والمذهب التي اختارها المستخدم في صفحة الأذان. */
    private void syncAdhanFromSite(WebView view) {
        try {
            view.evaluateJavascript(
                    "(function(){try{return localStorage.getItem('adhan.s')||''}catch(e){return ''}})()",
                    value -> {
                        if (value == null || value.length() < 4) return;
                        String json = value;
                        try {
                            json = new JSONObject("{\"v\":" + value + "}").getString("v");
                        } catch (Throwable ignored) {
                            json = value.replace("\\\"", "\"");
                        }
                        applyAdhanJson(json);
                    });
        } catch (Throwable ignored) {
        }
    }

    private void applyAdhanJson(String json) {
        try {
            JSONObject o = new JSONObject(json);
            double lat = o.optDouble("lat", 31.1325);
            double lon = o.optDouble("lon", 33.8033);
            String city = o.optString("name", "العريش");
            int method = o.optInt("method", 5);
            int school = o.optInt("school", 0);
            NoorAlarms.save(this, lat, lon, city, method, school);
            NoorAlarms.schedule(this);
        } catch (Throwable ignored) {
        }
    }

    private class Bridge {
        @JavascriptInterface
        public void setAdhan(String json) {
            applyAdhanJson(json);
        }

        @JavascriptInterface
        public void rescheduleAdhan() {
            try {
                NoorAlarms.schedule(MainActivity.this);
            } catch (Throwable ignored) {
            }
        }

        @JavascriptInterface
        public boolean isApp() {
            return true;
        }
    }

    private boolean handleUrl(String url) {
        if (url == null) return false;
        Uri u = Uri.parse(url);
        String host = u.getHost();
        if (host == null) return false;
        if (host.equals(HOST) || host.endsWith("." + HOST)) return false;
        if (url.startsWith("mailto:") || url.startsWith("tel:") || url.startsWith("whatsapp:")) {
            openExternal(url);
            return true;
        }
        openExternal(url);
        return true;
    }

    private void openExternal(String url) {
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
        } catch (Throwable ignored) {
        }
    }

    private void toast(String msg) {
        try {
            Toast.makeText(this, msg, Toast.LENGTH_SHORT).show();
        } catch (Throwable ignored) {
        }
    }

    private void askNotificationPermission() {
        try {
            if (Build.VERSION.SDK_INT >= 33) {
                if (checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                    requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 71);
                }
            }
        } catch (Throwable ignored) {
        }
    }

    /** يجعل الموقع يعمل بلا إنترنت عبر service worker الخاص به (بدون مكتبات إضافية). */
    private void enableServiceWorker() {
        try {
            Class<?> ctrl = Class.forName("androidx.webkit.ServiceWorkerController");
            ctrl.getMethod("getInstance").invoke(null);
        } catch (Throwable ignored) {
        }
    }

    private void hideSystemUi() {
        View decor = getWindow().getDecorView();
        decor.setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                        | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemUi();
    }

    @Override
    public void onBackPressed() {
        if (web != null && web.canGoBack()) {
            web.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        try {
            NoorAlarms.schedule(this);
        } catch (Throwable ignored) {
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        if (web != null) web.saveState(out);
    }

    @Override
    protected void onDestroy() {
        if (web != null) {
            web.loadUrl("about:blank");
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }
}
