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
            waitFor(scenario,"isSecureContext && Q.length===1000 && L.length===16 && document.getElementById('start')");
            assertEquals("1000",eval(scenario,"new Set(Q.map(q=>q.id)).size"));
            waitFor(scenario,"!document.getElementById('dgt-welcome').hidden");
            click(scenario,"dgt-welcome-start");
            waitFor(scenario,"document.getElementById('dgt-welcome').hidden && document.querySelector('.dgt-home-photo')?.naturalWidth>0");
            click(scenario,"dgt-theme");
            waitFor(scenario,"document.documentElement.dataset.theme==='dark'");
            // A packaged SVG must decode without any network.
            eval(scenario,"location.hash='priority-crossing'");
            waitFor(scenario,"document.querySelector('#diagram')?.naturalWidth>0");
            click(scenario,"exit");
            click(scenario,"start");
            waitFor(scenario,"document.querySelectorAll('.answer').length===3");
            eval(scenario,"document.querySelectorAll('.answer')[items[0][5]].click()");
            waitFor(scenario,"document.getElementById('next') && !document.getElementById('next').hidden");
            click(scenario,"next");
            waitFor(scenario,"i===1 && !answered");
            scenario.onActivity(MainActivity::goBack);
            waitFor(scenario,"document.getElementById('resume-training')");
            scenario.recreate();
            waitFor(scenario,"document.getElementById('resume-training') && document.getElementById('dgt-welcome').hidden && document.documentElement.dataset.theme==='dark'");
            click(scenario,"resume-training");
            waitFor(scenario,"i===1 && score===1 && trainingAnswers[0]===items[0][5]");
            click(scenario,"exit");
            click(scenario,"exam");
            click(scenario,"begin-exam");
            waitFor(scenario,"examData().active?.ids.length===30 && document.getElementById('clock')");
            eval(scenario,"document.querySelectorAll('[data-choice]')[2].click()");
            waitFor(scenario,"examData().active.answers[0]===2");
            click(scenario,"forward");
            waitFor(scenario,"examData().active.position===1");
            click(scenario,"exam-home");
            scenario.recreate();
            waitFor(scenario,"document.getElementById('exam')");
            click(scenario,"exam");
            waitFor(scenario,"examData().active.position===1 && examData().active.answers[0]===2");
            assertEquals("30",eval(scenario,"new Set(examData().active.ids).size"));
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
