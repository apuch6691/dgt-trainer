# DGT Trainer ES/RU · Android

Android-версия существующего учебного приложения, а не ярлык сайта. В APK встроены
те же вопросы, уроки, варианты, объяснения и иллюстрации; упаковка использует
SHELL из sw.js и не создаёт вторую базу. Веб-версия не изменяется.

- Предварительный package ID: com.apuch6691.dgttrainer; test APK — .dev (прогресс
  тестовой и будущей магазинной установок раздельный).
- Android 8.0+ (minSdk 26), compileSdk 36, targetSdk 36, versionName 0.42.1.
- WebViewAssetLoader предоставляет доверенный локальный HTTPS-origin.
  В APK нет разрешения INTERNET, нет удалённого JavaScript, рекламы, аккаунтов
  или аналитики. Ссылки BOE/DGT открываются в системном браузере.
- Локальная тренировка и экзамен сохраняются при перезапуске и обновлениях
  с тем же package ID и подписью. Прогресс браузерной PWA **не переносится
  автоматически**: хранилища разных приложений изолированы. Резервное
  копирование Android отключено; удаление приложения удаляет локальный прогресс.
- Озвучивание использует установленный испанский офлайн-голос Android.
  При отсутствии голоса выводится предложение установить его в настройках.
- Service worker в Android не регистрируется: обновление ресурсов происходит
  посредством обновления APK/AAB. Исходная PWA продолжает работать как прежде.

## Сборка

Нужны JDK 17, Gradle 8.13, Android SDK Platform 36, Build Tools 35.0.0, Node 22.
Из корня репозитория:

```bash
node --test
node android/tools/stage-assets.cjs
gradle -p android :app:assembleDebug :app:bundleRelease
gradle -p android :app:connectedDebugAndroidTest
```

Debug APK: android/app/build/outputs/apk/debug/app-debug.apk.
Release bundle: android/app/build/outputs/bundle/release/app-release.aab
(не подписан до настройки ключа владельца; не загружать в Play Console как есть).

CI на ветке android/initial-0421 собирает debug APK и неподписанный AAB;
в отдельном этапе предусмотрен инструментальный офлайн-тест Android 16.
Не хранить ключи подписи, пароли и личные данные в GitHub. До публикации см.
[карточку готовности Google Play](PLAY_RELEASE.md).
