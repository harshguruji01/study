# GuruStudy Security, OWASP MASVS L2 & Play Store Audit

## 1. Screen Capture & Anti-AI-Chatbot Lockdown (Vol 2 Modules 11–12)
- `FLAG_SECURE` enforced on `CbtExamActivity` via `SecureWindowManager.enforceFlagSecure`, blocking screenshots, system screen recorders, Recents thumbnails, and OS screen-reading (Circle to Search / Gemini screen context).
- `DisplayIntegrityMonitor` blocks Chromecast, Miracast, USB displays, and virtual displays (`scrcpy` / TeamViewer).
- `ForensicWatermarkOverlay` renders a shifting diagonal SHA-256 watermark.
- `ExamFocusGuard` enforces 3-strike app-switching auto-submission, `DisableSelection` + clipboard clearing, `filterTouchesWhenObscured = true`, `setHideOverlayWindows(true)`, and `resizeableActivity="false"`.

## 2. Network, Storage & Privacy Compliance (Vol 2 Modules 14–17)
- `network_security_config.xml` prohibits cleartext HTTP (`cleartextTrafficPermitted="false"`).
- `data_extraction_rules.xml` + `android:allowBackup="false"` prevent cloud/ADB backup leakage.
- `CryptoAndDrmManager` provides hardware-backed `AndroidKeyStore` AES-256-GCM encryption and HMAC-SHA256 anti-replay request signing.
- `ZeroPiiLogger` strips emails, phone numbers, JWTs, and API keys from logs.
- `DeviceSecurityChecker` detects root binaries, emulators, Frida/Xposed hooks, debuggers, and active VPN/HTTP proxies.

## 3. Version 2.0 Roadmap (Vol 1 Prompt 50)
1. Expand NCERT syllabus & CBT bank to CBSE Class 11 & 12 (PCM/PCB/Commerce).
2. Opt-in weekly Parent Progress Digest via Hostinger SMTP / Supabase Edge Function.
3. On-device quantized small language model (MediaPipe / LiteRT) for 100% offline doubt hints.
