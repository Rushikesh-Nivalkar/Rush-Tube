package com.rushtube.app;

import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.util.Log;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;

// RushTube: the whole UI is the web app (src/), YouTube comes from the shared
// rush-youtube-core (com.rush.youtube.YouTubeBridge → window.RushYouTube).
public class MainActivity extends BridgeActivity {
    private static final String TAG = "RushTube";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        WebView webView = getBridge().getWebView();
        webView.addJavascriptInterface(new AppBridge(), "RushTubeApp");
        // In-app updates (src/hooks/useApkUpdater.js), same mechanism as Rush Flix.
        webView.addJavascriptInterface(new ApkUpdaterPlugin(this, webView), "RushTubeUpdater");
        try {
            webView.addJavascriptInterface(new com.rush.youtube.YouTubeBridge(this, webView), "RushYouTube");
        } catch (Throwable e) {
            Log.e(TAG, "YouTube engine unavailable", e);
        }
    }

    // Back goes to the web app first (App.jsx "rushtube:back"): it closes a sheet,
    // search or channel page, or calls exitApp() on the Home feed.
    @Override
    public void onBackPressed() {
        WebView webView = getBridge() != null ? getBridge().getWebView() : null;
        if (webView != null) {
            webView.post(() -> webView.evaluateJavascript(
                "window.dispatchEvent(new CustomEvent('rushtube:back'))", null));
        } else {
            super.onBackPressed();
        }
    }

    // src/utils/native.js
    private class AppBridge {
        // Back on the Home feed: send the app to the background (like Home),
        // so it reopens where it was.
        @JavascriptInterface
        public void exitApp() {
            runOnUiThread(() -> moveTaskToBack(true));
        }

        // https links only → the phone's browser.
        @JavascriptInterface
        public void openUrl(String url) {
            if (url == null || !url.startsWith("https://")) return;
            runOnUiThread(() -> view(url, null));
        }

        // Sign-in page (youtube.com/activate): the YouTube app first, where the
        // user is usually signed in already; no YouTube app → the browser.
        @JavascriptInterface
        public void openInYouTube(String url) {
            if (url == null || !url.startsWith("https://")) return;
            runOnUiThread(() -> {
                if (!view(url, "com.google.android.youtube")) view(url, null);
            });
        }
    }

    private boolean view(String url, String pkg) {
        try {
            Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(url)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            if (pkg != null) i.setPackage(pkg);
            startActivity(i);
            return true;
        } catch (Exception e) {
            Log.w(TAG, "can't open " + url + (pkg != null ? " in " + pkg : ""), e);
            return false;
        }
    }
}
