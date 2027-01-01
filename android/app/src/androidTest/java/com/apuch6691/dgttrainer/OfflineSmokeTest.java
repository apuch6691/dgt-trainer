package com.apuch6691.dgttrainer;

import android.content.Context;
import android.content.pm.PackageManager;
import android.net.Uri;
import androidx.test.core.app.ActivityScenario;
import androidx.test.ext.junit.runners.AndroidJUnit4;
import androidx.test.platform.app.InstrumentationRegistry;
import org.junit.Test;
import org.junit.runner.RunWith;

import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicReference;
import static org.junit.Assert.*;

@RunWith(AndroidJUnit4.class)
public class OfflineSmokeTest {
    private static String eval(ActivityScenario<MainActivity> scenario,String js) throws Exception {
        CountDownLatch latch = new CountDownLatch(1);
        AtomicReference<String> result = new AtomicReference<>();
        scenario.onActivity(activity -> activity.viewForTest().evaluateJavascript(js,
            value -> {result.set(value);latch.countDown();}));
        assertTrue("JS callback timeout",latch.await(10,TimeUnit.SECONDS));
        return result.get();
    }
    private static void waitFor(ActivityScenario<MainActivity> scenario,String expression) throws Exception {
        long deadline=System.currentTimeMillis()+25000;
        while(System.currentTimeMillis()<deadline) {
            if ("true".equals(eval(scenario,"(()=>{try{return Boolean("+expression+");}catch(e){return false}})()"))) return;
            Thread.sleep(150);
        }
        fail("Timed out: "+expression+"; "+eval(scenario,"document.body?.innerText?.slice(0,600)"));
    }
    private static void click(ActivityScenario<MainActivity> s,String id) throws Exception {
        waitFor(s,"document.getElementById('"+id+"')");
        eval(s,"document.getElementById('"+id+"').click()");
    }
    @Test public void offlineBankAndTrainingAndExamSurviveRecreation() throws Exception {
        Context context=InstrumentationRegistry.getInstrumentation().getTargetContext();
        assertEquals(PackageManager.PERMISSION_DENIED,context.checkSelfPermission(android.Manifest.permission.INTERNET));
        try(ActivityScenario<MainActivity> scenario=ActivityScenario.launch(MainActivity.class)) {
            waitFor(scenario,"isSecureContext && Q.length===1000 && L.length===16 && document.getElementById('exam')");
            assertEquals("1000",eval(scenario,"new Set(Q.map(q=>q.id)).size"));
            waitFor(scenario,"document.querySelector('.brand img')?.naturalWidth>0");
            click(scenario,"settings");
            eval(scenario,"document.getElementById('theme').value='dark';document.getElementById('theme').dispatchEvent(new Event('change'))");
            waitFor(scenario,"document.documentElement.dataset.theme==='dark'");
            click(scenario,"nav-back");
            eval(scenario,"document.querySelector('[data-nav=practice]').click()");
            click(scenario,"marathon");
            click(scenario,"begin");
            waitFor(scenario,"document.querySelectorAll('[data-answer]').length===3");
            eval(scenario,"document.getElementById('counter').click();document.querySelectorAll('[data-number]')[Q.findIndex(q=>q.illustration)].click()");
            waitFor(scenario,"document.querySelector('.q-image')?.naturalWidth>0");
            click(scenario,"translate");
            waitFor(scenario,"document.querySelectorAll('.ru-choice').length===3");
            click(scenario,"favorite");
            eval(scenario,"document.querySelector('[data-answer]').click()");
            waitFor(scenario,"document.querySelector('.q-feedback')");
            scenario.onActivity(MainActivity::goBack);
            waitFor(scenario,"document.getElementById('resume')");
            scenario.recreate();
            waitFor(scenario,"document.getElementById('resume') && document.documentElement.dataset.theme==='dark'");
            click(scenario,"resume");
            waitFor(scenario,"document.querySelector('.q-feedback') && document.getElementById('favorite').getAttribute('aria-pressed')==='true'");
            click(scenario,"nav-back");
            click(scenario,"exam");
            click(scenario,"start-exam");
            String data = "JSON.parse(localStorage.getItem('dgt-ux-prototype-v1'))";
            waitFor(scenario,data+".sessions.exam.ids.length===30 && document.getElementById('clock')");
            eval(scenario,"document.querySelectorAll('[data-answer]')[2].click()");
            click(scenario,"confirm-answer");
            waitFor(scenario,data+".sessions.exam.answers[0]===2 && "+data+".sessions.exam.pos===1");
            String deadline = eval(scenario,data+".sessions.exam.deadline");
            click(scenario,"nav-back");
            scenario.recreate();
            waitFor(scenario,"document.getElementById('exam')");
            click(scenario,"exam");
            waitFor(scenario,data+".sessions.exam.pos===1 && "+data+".sessions.exam.answers[0]===2");
            assertEquals(deadline,eval(scenario,data+".sessions.exam.deadline"));
            assertEquals("true",eval(scenario,"typeof DgtNative?.postMessage==='function'"));
        }
    }
    @Test public void navigationAllowlist() {
        assertTrue(MainActivity.isLocalAsset(Uri.parse("https://appassets.androidplatform.net/assets/index.html")));
        assertFalse(MainActivity.isLocalAsset(Uri.parse("https://appassets.androidplatform.net.evil.example/assets/index.html")));
        assertTrue(MainActivity.isOfficialExternalLink(Uri.parse("https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514")));
        assertTrue(MainActivity.isOfficialExternalLink(Uri.parse("https://sede.dgt.es/")));
        assertFalse(MainActivity.isOfficialExternalLink(Uri.parse("https://dgt.es.evil.example/")));
        assertFalse(MainActivity.isOfficialExternalLink(Uri.parse("https://other.example@www.boe.es/")));
        assertFalse(MainActivity.isOfficialExternalLink(Uri.parse("file:///data/local/tmp/test")));
    }
}
