# Mobile App Bug Report — Oyen Tembus PTN (Dec 2026)

**Summary:** 0 native crashes, 0 OS-recorded ANRs, and **11 confirmed bugs** (1 Blocker, 1 Critical, 4 High, 3 Medium, 2 Low) found on physical device **realme 5 Pro (RMX1971)** running `ai.oyentembusptn.app` `v1.0.0` (`versionCode=7`) on Dec 23, 2026.

---

### BUG-MOB-001

Title: Upgrade ke Pro – "Paket tidak tersedia" button is disabled and Play Billing fails  
Environment: Oyen Tembus PTN v1.0.0 (versionCode 7), Android (realme 5 Pro / RMX1971, 3.7 GB RAM), production/installed build  
Severity: Blocker

Steps:
1. Open the Oyen Tembus PTN app
2. Tap the "Profil" tab
3. Tap "Upgrade ke Pro"
4. Tap the "Paket tidak tersedia" button at the bottom

Expected: Play Store Pro package pricing loads and tapping the CTA opens the Google Play Billing purchase sheet  
Actual: Button displays "Paket tidak tersedia", tapping does nothing, and `logcat` throws RevenueCat `ConfigurationError` (no Play Store products registered for offerings)  
Evidence: [upgrade-pro-paket-tidak-tersedia.png](./bug-evidence/upgrade-pro-paket-tidak-tersedia.png)

---

### BUG-MOB-002

Title: App Performance – RNSkia detached SurfaceTexture loop causes 126% idle CPU, 96.95% frame jank, 4,950ms GPU stalls, and 660 MB RAM leak  
Environment: Oyen Tembus PTN v1.0.0 (versionCode 7), Android (realme 5 Pro / RMX1971, 3.7 GB RAM), production/installed build  
Severity: Critical

Steps:
1. Open the Oyen Tembus PTN app
2. Navigate across 2–3 tabs (Beranda, Belajar, Latihan, Profil)
3. Leave the app idle in the foreground for 15–30 seconds
4. Inspect `logcat`, `top`, `dumpsys gfxinfo`, and `dumpsys meminfo`

Expected: Idle CPU `< 5%`, janky frames `< 5%`, PSS memory `< 250 MB`, no GPU stalls, and no continuous Skia/OpenGL error spam  
Actual: `RNSkia` spams `updateAndRelease() failed` / `EGLConsumer is not attached to an OpenGL ES context` ~15–20x/sec while idle; idle CPU hits `126%`, janky frames reach `96.95%` (`30,852/31,823`), 3 GPU stalls hit `4,950ms` (50ms shy of ANR), memory hits `659.8 MB` PSS + `168.6 MB` SwapPss (`140 MB` free RAM left), and navigation triggers `268–336ms` GC pauses with `A resource failed to call release.` warnings (recurring regression since Dec 1)  
Evidence: [idle-cpu-top.txt](./bug-evidence/idle-cpu-top.txt), [app_crash_logs.txt](./app_crash_logs.txt)

---

### BUG-MOB-003

Title: Navigation – Android hardware Back button minimizes app instead of returning to previous screen  
Environment: Oyen Tembus PTN v1.0.0 (versionCode 7), Android (realme 5 Pro / RMX1971, 3.7 GB RAM), production/installed build  
Severity: High

Steps:
1. Open the Oyen Tembus PTN app
2. Navigate to a nested screen (e.g., Latihan -> Penalaran Umum -> Question #1, or Profil -> Upgrade ke Pro)
3. Press the Android hardware/system Back button (`KEYCODE_BACK`)

Expected: App pops the current route and returns to the parent screen (Penalaran Umum list or Profil tab)  
Actual: App immediately minimizes to the Android home launcher (`com.oppo.launcher/.Launcher`)  
Evidence: [back-button-minimizes-app.png](./bug-evidence/back-button-minimizes-app.png)

---

### BUG-MOB-004

Title: Tryout – expired tryouts remain active under "Tersedia" and can be started  
Environment: Oyen Tembus PTN v1.0.0 (versionCode 7), Android (realme 5 Pro / RMX1971, 3.7 GB RAM), production/installed build  
Severity: High

Steps:
1. Open the Oyen Tembus PTN app (tested Dec 23, 2026)
2. Tap the "Tryout" tab
3. Locate "TO 5 - Simulasi UTBK 2026" (`Berakhir 2026-04-30`) under "Tersedia"
4. Tap the orange "Kerjakan" button

Expected: Expired tryouts are disabled/archived or show an expiration message blocking start  
Actual: Tapping "Kerjakan" opens the full Tryout Detail screen (`160 Soal`, `195 Menit`) with an active "Mulai Tryout" button and no expiry validation  
Evidence: [tryout-expired-list.png](./bug-evidence/tryout-expired-list.png), [tryout-expired-startable.png](./bug-evidence/tryout-expired-startable.png)

---

### BUG-MOB-005

Title: Learning Progress – chapter completion percentage mismatches between Beranda and Belajar  
Environment: Oyen Tembus PTN v1.0.0 (versionCode 7), Android (realme 5 Pro / RMX1971, 3.7 GB RAM), production/installed build  
Severity: High

Steps:
1. Open the "Beranda" tab and check "Lanjut Belajar" for Penalaran Umum Bab 1
2. Tap the "Belajar" tab
3. Check "Materi Subtes -> Penalaran Umum"

Expected: Both screens display the exact same completion percentage for Penalaran Umum Bab 1  
Actual: Beranda displays `50% selesai`, while Belajar displays `100%` (`1 dari 10 bab selesai`)  
Evidence: [progress-beranda-50.png](./bug-evidence/progress-beranda-50.png), [progress-belajar-100.png](./bug-evidence/progress-belajar-100.png)

---

### BUG-MOB-006

Title: Latihan – Bank Soal question count shows 614 on overview but only 20 inside Penalaran Umum  
Environment: Oyen Tembus PTN v1.0.0 (versionCode 7), Android (realme 5 Pro / RMX1971, 3.7 GB RAM), production/installed build  
Severity: High

Steps:
1. Open the "Latihan" tab and note the question count on the "Penalaran Umum" card
2. Tap "Penalaran Umum"
3. Check the available question count on the detail screen

Expected: Detail screen displays `614 soal tersedia` (matching the overview) or clearly indicates pagination  
Actual: Overview displays `614 soal`, while the detail screen displays `20 soal tersedia`  
Evidence: [latihan-pu-614-soal.png](./bug-evidence/latihan-pu-614-soal.png), [latihan-pu-20-soal.png](./bug-evidence/latihan-pu-20-soal.png)

---

### BUG-MOB-007

Title: Profil & Paywall – past SNBT year 2025 is selectable and paywall hardcodes stale "SNBT 2026" copy  
Environment: Oyen Tembus PTN v1.0.0 (versionCode 7), Android (realme 5 Pro / RMX1971, 3.7 GB RAM), production/installed build  
Severity: Medium

Steps:
1. Open "Profil -> Edit Profil" and check the "Tahun Target SNBT" options
2. Go back and open "Profil -> Upgrade ke Pro"
3. Compare the package validity copy against the Beranda countdown (`127 hari menuju SNBT`, targeting 2027)

Expected: Only current/upcoming SNBT years (`>= 2027`) are selectable and paywall validity reflects the active SNBT cycle  
Actual: Edit Profil allows selecting past year `2025`, and Upgrade ke Pro hardcodes `"Sampai SNBT 2026"` / `"Sekali bayar, berlaku sampai SNBT 2026"`  
Evidence: [edit-profil-tahun-2025.png](./bug-evidence/edit-profil-tahun-2025.png), [upgrade-pro-paket-tidak-tersedia.png](./bug-evidence/upgrade-pro-paket-tidak-tersedia.png)

---

### BUG-MOB-008

Title: Belajar / Flashcard – empty state prompts user to create flashcard but has no action button  
Environment: Oyen Tembus PTN v1.0.0 (versionCode 7), Android (realme 5 Pro / RMX1971, 3.7 GB RAM), production/installed build  
Severity: Medium

Steps:
1. Open the "Belajar" tab
2. Tap the "Flashcard" card
3. Look for a button or header action to create or generate a flashcard

Expected: Screen displays a working "Buat Flashcard" / "Generate dari Catatan" button or header `+` action  
Actual: Screen shows `"Belum ada flashcard — Buat flashcard pertamamu atau generate dari catatanmu!"` with no button or CTA anywhere on the screen  
Evidence: [flashcard-empty-no-cta.png](./bug-evidence/flashcard-empty-no-cta.png)

---

### BUG-MOB-009

Title: QA Automation – UIAutomator hierarchy dump fails with "could not get idle state"  
Environment: Oyen Tembus PTN v1.0.0 (versionCode 7), Android (realme 5 Pro / RMX1971, 3.7 GB RAM), production/installed build  
Severity: Medium

Steps:
1. Open the Oyen Tembus PTN app in the foreground
2. Run `adb shell uiautomator dump /sdcard/window_dump.xml`

Expected: UIAutomator dumps the view hierarchy XML cleanly  
Actual: Command fails with `ERROR: could not get idle state.` due to the continuous `RNSkia` detached `SurfaceTexture` render loop  
Evidence: [app_crash_logs.txt](./app_crash_logs.txt)

---

### BUG-MOB-010

Title: Belajar / Rencana Belajar – copy claims study plan matches Target PTN when Target PTN is unset  
Environment: Oyen Tembus PTN v1.0.0 (versionCode 7), Android (realme 5 Pro / RMX1971, 3.7 GB RAM), production/installed build  
Severity: Low

Steps:
1. Leave "Target PTN" unset (`Belum dipilih`)
2. Open "Belajar -> Rencana Belajar"
3. Read the header/empty-state copy

Expected: Copy prompts the user to select a Target PTN first  
Actual: Copy states the study plan is customized for the user's Target PTN even though none is selected  
Evidence: [rencana-belajar-target-ptn-empty.png](./bug-evidence/rencana-belajar-target-ptn-empty.png)

---

### BUG-MOB-011

Title: Android Manifest – unused RECORD_AUDIO permission, media playback service, and Amazon IAP receiver declared  
Environment: Oyen Tembus PTN v1.0.0 (versionCode 7), Android (realme 5 Pro / RMX1971, 3.7 GB RAM), production/installed build  
Severity: Low

Steps:
1. Connect the Android device via ADB
2. Run `adb shell dumpsys package ai.oyentembusptn.app`
3. Inspect the declared permissions, services, and receivers

Expected: Only permissions, services, and receivers actively used by the app are declared  
Actual: APK declares `android.permission.RECORD_AUDIO`, `AudioControlsService` (`FOREGROUND_SERVICE_MEDIA_PLAYBACK`), and an Amazon IAP broadcast receiver with no visible matching UI (Play Store review risk under `targetSdk=36`)  
Evidence: [manifest-dumpsys-package.txt](./bug-evidence/manifest-dumpsys-package.txt)

