# UX trial 0.44.0 (design experiment, not a Play release)

Based on Android 0.43.0 preview and its unchanged 1000-question author bank. Main and Android 0.43.0 are not modified. A separate .uxtrial application ID and storage key protect existing progress. Mobile-first navy/amber/cream identity, existing original coast photo, practice tickets (33×30 + 1×10), topics, marathon, favorites, mistakes, reference lessons, both exam confirmation behaviors and navigation. Prototype does not import former progress or act as a replacement for the production engine. No new question data, no telemetry, no new permissions, no public release. The UX trial only reports Russian explanations from existing records.
 
Local static build: `node android/tools/ux-stage.cjs /absolute/Trial.html --standalone`. Local stage: `node android/tools/ux-stage.cjs`. Build debug only; browser CI is required before APK compilation. Production AAB deliberately disabled. Physical device and WebView installation tests still required. 

## 2027-01-01 preliminary QA

Standalone browser run 53192727757: browser job succeeded, including full 1000-question navigation and translation/diagram decoding. Local Node tests: 40/40 (37 existing + 3 trial-specific VM tests). First APK job stopped at Android SDK setup before compilation; the workflow now pins platform-tools, as in the previous proven Android workflow. Android-specific smoke tests replaced only on this experimental branch and offline emulator job added. Do not treat APK as tested until the new build and emulator succeed.

## 0.45.0 Route · 2027-01-01
Trial branch only, based on 5611c6a. Separate .uxroute debug install. Same-origin v1 records remain readable, but Android sandboxes do not share progress. Exam answers now advance once and wrap. Completed exams retain bilingual questions and keys for up to 30 sessions. Legacy keys are estimated from the current bank and labelled. Raw invalid records are backed up when storage allows. One active window supported, with stale-write detection. Home prioritizes unfinished chapters and tickets. Practice-only notes, number picker, clickable progress. No question changes.
Local Node navigation tests passed 4/4. Standalone bundle validated 1000 IDs, 16 chapters. Check CI browser, signing and emulator, then physical device and large text before wider use. Next priorities are export/import between installs and longitudinal learning metrics.
