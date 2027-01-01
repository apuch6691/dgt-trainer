# DGT Trainer ES/RU: design trial (experimental)

Separate browser route for user evaluation of the new navigation. Uses the existing published ES/RU content and original brand artwork. Independent progress in `dgt-ux-prototype-v1`; existing PWA entrypoint, manifest, service worker, bank and production storage are unchanged. Trial page does not itself register a service worker; use the downloadable standalone HTML or APK for a dedicated offline copy. No Play Store release.
 
The self-contained version passed the 1000-question mobile Chrome test on CI run 53192727757; 40/40 Node tests pass locally including 3 trial-specific tests. Android source and CI live separately on branch android/ux-trial-0440. This browser trial deliberately does not implement full production engine multi-tab concurrency guarantees. Use one browser tab during evaluation.
