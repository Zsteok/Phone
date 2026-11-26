package app.ttserd.baohao;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

/**
 * BaoHao shell: a single WebView that serves the bundled web app from
 * the APK assets under the https://localhost origin (the same technique
 * Capacitor uses), so WebCrypto and IndexedDB get a secure, persistent
 * origin without any network access. No INTERNET permission is needed:
 * every request to that origin is answered from local assets.
 */
public class MainActivity extends Activity {

    private WebView webView;

    private static final Map<String, String> MIME = new HashMap<String, String>();
    static {
        MIME.put("html", "text/html");
        MIME.put("css", "text/css");
        MIME.put("js", "text/javascript");
        MIME.put("json", "application/json");
        MIME.put("png", "image/png");
        MIME.put("svg", "image/svg+xml");
        MIME.put("ico", "image/x-icon");
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        webView = new WebView(this);
        setContentView(webView);

        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMediaPlaybackRequiresUserGesture(true);

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                String host = request.getUrl().getHost();
                if (host != null && host.equals("localhost")) {
                    String path = request.getUrl().getPath();
                    if (path == null || path.equals("/") || path.isEmpty()) {
                        path = "/index.html";
                    }
                    String assetPath = "www" + path;
                    try {
                        InputStream in = getAssets().open(assetPath);
                        String ext = "";
                        int dot = assetPath.lastIndexOf('.');
                        if (dot >= 0) ext = assetPath.substring(dot + 1).toLowerCase();
                        String mime = MIME.containsKey(ext) ? MIME.get(ext) : "application/octet-stream";
                        Map<String, String> headers = new HashMap<String, String>();
                        headers.put("Access-Control-Allow-Origin", "*");
                        return new WebResourceResponse(mime, "utf-8", 200, "OK", headers, in);
                    } catch (IOException e) {
                        return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", null, null);
                    }
                }
                // Anything that is not our local origin is blocked outright:
                // the app must never touch the network.
                return new WebResourceResponse("text/plain", "utf-8", 403, "Blocked", null, null);
            }
        });

        webView.loadUrl("https://localhost/index.html");
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}
