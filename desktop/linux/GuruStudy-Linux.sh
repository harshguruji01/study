#!/usr/bin/env bash
set -e
APP_URL="https://study.webguruji.online/app/"
DESKTOP_DIR="${HOME}/.local/share/applications"
mkdir -p "$DESKTOP_DIR"

cat > "$DESKTOP_DIR/gurustudy.desktop" <<EOF
[Desktop Entry]
Name=GuruStudy
Comment=CBSE Class 10 Board Exam Companion (Auto-OTA)
Exec=bash -c 'if command -v google-chrome >/dev/null; then google-chrome --app=$APP_URL; elif command -v chromium >/dev/null; then chromium --app=$APP_URL; elif command -v brave-browser >/dev/null; then brave-browser --app=$APP_URL; else xdg-open $APP_URL; fi'
Icon=web-browser
Terminal=false
Type=Application
Categories=Education;
EOF

chmod +x "$DESKTOP_DIR/gurustudy.desktop"
if command -v google-chrome >/dev/null; then
  nohup google-chrome --app="$APP_URL" >/dev/null 2>&1 &
elif command -v chromium >/dev/null; then
  nohup chromium --app="$APP_URL" >/dev/null 2>&1 &
elif command -v brave-browser >/dev/null; then
  nohup brave-browser --app="$APP_URL" >/dev/null 2>&1 &
else
  xdg-open "$APP_URL"
fi
