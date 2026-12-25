#!/usr/bin/env bash
set -euo pipefail

KEY_ALIAS="${1:-micronation-upload}"
DNAME="${2:-CN=Micro-Nation Chaos, OU=Games, O=Micro-Nation Studio, L=City, S=State, C=US}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ANDROID_DIR="${SCRIPT_DIR}/../android"
KEYSTORE_PATH="${ANDROID_DIR}/upload-keystore.jks"
PROPS_PATH="${ANDROID_DIR}/keystore.properties"

if ! command -v keytool >/dev/null 2>&1; then
  echo "Error: keytool not found. Install JDK 21 or Android Studio first." >&2
  exit 1
fi

if [ -f "$KEYSTORE_PATH" ]; then
  echo "Error: Keystore already exists at $KEYSTORE_PATH." >&2
  exit 1
fi

read -rsp "Enter a strong keystore password (min 6 chars): " STORE_PASS
echo ""
if [ "${#STORE_PASS}" -lt 6 ]; then
  echo "Error: Password must be at least 6 characters." >&2
  exit 1
fi

keytool -genkeypair -v \
  -keystore "$KEYSTORE_PATH" \
  -storetype PKCS12 \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000 \
  -alias "$KEY_ALIAS" \
  -storepass "$STORE_PASS" \
  -keypass "$STORE_PASS" \
  -dname "$DNAME"

cat > "$PROPS_PATH" <<EOF
storeFile=upload-keystore.jks
storePassword=${STORE_PASS}
keyAlias=${KEY_ALIAS}
keyPassword=${STORE_PASS}
EOF

echo "Created ${KEYSTORE_PATH} and ${PROPS_PATH} (gitignored)."
echo "Back up upload-keystore.jks securely before uploading to Google Play Console!"
