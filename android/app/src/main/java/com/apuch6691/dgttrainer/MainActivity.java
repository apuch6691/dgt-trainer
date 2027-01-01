package com.apuch6691.dgttrainer;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import android.view.View;
import android.view.WindowInsets;

import android.webkit.JsResult;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import androidx.webkit.WebViewAssetLoader;
import androidx.webkit.WebViewCompat;
import androidx.webkit.WebViewFeature;

import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.nio.charset.StandardCharsets;
import java.util.Collections;
import java.util.Locale;
import java.util.Set;

public final class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String ORIGIN = "https://" + HOST;
    private static final String START = ORIGIN + "/assets/index.html";
    private FrameLayout root;
    private WebView web;
    private TextToSpeech tts;
    private boolean ttsReady;
    private boolean destroyed;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(16, 24, 39));
        // Android 15/16 enforce edge-to-edge for target API 36. Keep all controls
        // inside system-bar/cutout insets in portrait and landscape.
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener((view, insets) -> {
                android.graphics.Insets bars = insets.getInsets(
                    WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
                return insets;
            });
        }
        setContentView(root);
        root.requestApplyInsets();
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::goBack);
        }
        // The system engine is optional; only an installed, non-network ES voice is used.
        tts = new TextToSpeech(this, status -> runOnUiThread(() -> {
            if (!destroyed) ttsReady = (status == TextToSpeech.SUCCESS);
        }));
        configureWebView();
    }

    private void configureWebView() {
        WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
            .build();
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(16,24,39));
        web.setLayoutParams(new FrameLayout.LayoutParams(
            FrameLayout.LayoutParams.MATCH_PARENT,FrameLayout.LayoutParams.MATCH_PARENT));
        WebView.setWebContentsDebuggingEnabled(false);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setAllowFileAccessFromFileURLs(false);
        settings.setAllowUniversalAccessFromFileURLs(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setSupportMultipleWindows(false);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        settings.setBlockNetworkLoads(true);
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (isLocalAsset(uri) && "GET".equals(request.getMethod())) {
                    WebResourceResponse response = loader.shouldInterceptRequest(uri);
                    if (response != null) return response;
                }
                // Do not fall back to the internet, including for broken asset URLs.
                return denied();
            }
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (request.isForMainFrame() && isLocalAsset(uri) &&
                    "/assets/index.html".equals(uri.getPath())) return false;
                if (request.isForMainFrame() && request.hasGesture() && isOfficialExternalLink(uri)) {
                    stopSpeech();
                    try {
                        Intent external = new Intent(Intent.ACTION_VIEW, uri);
                        external.addCategory(Intent.CATEGORY_BROWSABLE);
                        startActivity(external);
                    } catch (ActivityNotFoundException e) {
                        Toast.makeText(MainActivity.this,"Браузер недоступен",Toast.LENGTH_SHORT).show();
                    }
                }
                return true;
            }
            @Override public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                stopSpeech();
                root.removeView(view);
                view.destroy();
                if (!destroyed) configureWebView();
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public void onPermissionRequest(PermissionRequest request) { request.deny(); }
            @Override public boolean onJsConfirm(WebView view, String url, String message, JsResult result) {
                new AlertDialog.Builder(MainActivity.this).setMessage(message)
                    .setPositiveButton("Да",(dialog,which)->result.confirm())
                    .setNegativeButton("Отмена",(dialog,which)->result.cancel())
                    .setOnCancelListener(dialog->result.cancel()).show();
                return true;
            }
            @Override public boolean onJsAlert(WebView view,String url,String message,JsResult result) {
                new AlertDialog.Builder(MainActivity.this).setMessage(message)
                    .setPositiveButton("OK",(dialog,which)->result.confirm())
                    .setOnCancelListener(dialog->result.confirm()).show();
                return true;
            }
        });
        // Origin-scoped message bridge; never expose addJavascriptInterface to remote pages.
        if (WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER)) {
            WebViewCompat.addWebMessageListener(web,"DgtNative",Collections.singleton(ORIGIN),
                (view,message,sourceOrigin,isMainFrame,replyProxy)-> {
                    if (!isMainFrame || !isTrustedOrigin(sourceOrigin)) return;
                    handleSpeechMessage(message.getData());
                });
        }
        root.addView(web);
        web.loadUrl(START);
    }

    static boolean isTrustedOrigin(Uri uri) {
        return uri != null && "https".equals(uri.getScheme()) && HOST.equals(uri.getHost()) &&
            (uri.getPort() == -1 || uri.getPort() == 443) && uri.getUserInfo() == null;
    }
    static boolean isLocalAsset(Uri uri) {
        return isTrustedOrigin(uri) && uri.getPath() != null && uri.getPath().startsWith("/assets/");
    }
    static boolean isOfficialExternalLink(Uri uri) {
        if (uri == null || !"https".equals(uri.getScheme()) || uri.getUserInfo()!=null ||
            (uri.getPort()!=-1 && uri.getPort()!=443) || uri.getHost()==null) return false;
        String host = uri.getHost().toLowerCase(Locale.ROOT);
        return host.equals("boe.es") || host.endsWith(".boe.es") ||
               host.equals("dgt.es") || host.endsWith(".dgt.es");
    }
    private static WebResourceResponse denied() {
        return new WebResourceResponse("text/plain","UTF-8",403,"Forbidden",Collections.emptyMap(),
            new ByteArrayInputStream("Blocked".getBytes(StandardCharsets.UTF_8)));
    }
    private void handleSpeechMessage(String message) {
        if (message==null || message.length()>16000 || destroyed) return;
        try {
            JSONObject data = new JSONObject(message);
            String action = data.optString("action");
            if ("cancel".equals(action)) stopSpeech();
            else if ("speak".equals(action)) {
                String text = data.optString("text");
                if (!text.trim().isEmpty() && text.length()<=TextToSpeech.getMaxSpeechInputLength()) speak(text);
            }
        } catch (Exception ignored) { /* Unrecognised bridge message: no action. */ }
    }
    private void speak(String text) {
        if (!ttsReady || tts==null) { showMissingVoice(); return; }
        Set<Voice> voices = tts.getVoices();
        Voice selected = null;
        if (voices!=null) {
            for (Voice voice : voices) {
                if (voice.isNetworkConnectionRequired() || !"es".equals(voice.getLocale().getLanguage()) ||
                    (voice.getFeatures()!=null && voice.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED))) continue;
                if (selected==null || "ES".equals(voice.getLocale().getCountry())) selected=voice;
                if ("ES".equals(voice.getLocale().getCountry())) break;
            }
        }
        if (selected==null || tts.setVoice(selected)!=TextToSpeech.SUCCESS) {showMissingVoice();return;}
        tts.setSpeechRate(0.8f);
        if (tts.speak(text,TextToSpeech.QUEUE_FLUSH,null,"dgt-question")!=TextToSpeech.SUCCESS)
            showMissingVoice();
    }
    private void showMissingVoice() {
        Toast.makeText(this,"Установите офлайн-голос испанского языка в настройках синтеза речи Android.",Toast.LENGTH_LONG).show();
    }
    private void stopSpeech() { if (tts!=null) tts.stop(); }

    // Package-private for instrumentation tests, no bridge access.
    WebView viewForTest() { return web; }
    void goBack() {
        stopSpeech();
        if(web==null) { moveTaskToBack(true); return; }
        web.evaluateJavascript("window.dgtAndroidBack ? window.dgtAndroidBack() : false",
            result -> { if (!"true".equals(result) && !destroyed) moveTaskToBack(true); });
    }
    @SuppressWarnings("deprecation") @Override public void onBackPressed() { goBack(); }
    @Override protected void onPause() {
        stopSpeech();
        if(web!=null) web.onPause();
        super.onPause();
    }
    @Override protected void onResume() {
        super.onResume();
        if(web!=null) web.onResume();
    }
    @Override protected void onDestroy() {
        destroyed=true;
        stopSpeech();
        if(tts!=null){tts.shutdown();tts=null;}
        if(web!=null){root.removeView(web);web.destroy();web=null;}
        super.onDestroy();
    }
}
