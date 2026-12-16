# Rollout

Steer a rolling ball down an endless neon drop. Two buttons, no brakes, and it only gets faster.

## Get the Android app

1. Open the **[latest release](https://github.com/perion2023/rollout-releases/releases/latest)** on your phone.
2. Tap the `.apk` file to download it, then open it.
3. If Android asks, allow installing apps from your browser, then tap **Install**.

The app updates itself: when a newer build is out, an **Update ready** bar appears at the top when you open it. Tap **Install** and Android installs it over the old version, keeping your progress.

## Get the Windows app

1. Open the **[latest release](https://github.com/perion2023/rollout-releases/releases/latest)** on your PC.
2. Download the `.exe` file and run it. Nothing to install.
3. Windows may show "Windows protected your PC" because the app isn't code-signed: click **More info** → **Run anyway**.

Press **F11** for full screen. It checks for updates on launch the same way the Android app does.

## Play in a browser

Once GitHub Pages is turned on (Settings → Pages → Source: **GitHub Actions**), the game is at
https://perion2023.github.io/rollout-releases/ — use **Add to Home Screen** for a full-screen app with its own icon.

## How it is built

Every push to `main` runs `.github/workflows/build.yml`, which:

- wraps `www/` (the game) in an Android app with [Capacitor](https://capacitorjs.com),
- sets the app icon and splash screen from `android-res/`,
- builds a Windows `.exe` with [Electron](https://www.electronjs.org) from `desktop/`,
- numbers the build, signs the APK and publishes both files as a new GitHub release,
- deploys `www/` to GitHub Pages.

### Signing key

Android only installs an update if it is signed with the same key as the installed app. `signing/rollout.keystore` is used by default. Because this repository is public, anyone can read that key. To use a private key instead, add two repository secrets, `ROLLOUT_KEYSTORE_B64` (the keystore, base64-encoded) and `ROLLOUT_KEYSTORE_PASS`, and the workflow uses them automatically. Switching keys means uninstalling the old app once.
