#!/bin/bash
# Manual APK build for BaoHao (保号提醒) — same no-Gradle toolchain as SealNotes.
set -e
cd "$(dirname "$0")"
export PATH=~/jdk17/bin:$PATH
BT=~/android-sdk/build-tools/35.0.0
AJAR=~/android-sdk/platforms/android-35/android.jar
JAVAC=~/jdk17/bin/javac
rm -rf out && mkdir -p out/classes

echo "[1/6] aapt2 compile + link"
$BT/aapt2 compile --dir res -o out/compiled.zip
$BT/aapt2 link -o out/base.apk -I "$AJAR" --manifest AndroidManifest.xml out/compiled.zip

echo "[2/6] javac"
$JAVAC -source 17 -target 17 -cp "$AJAR" -d out/classes $(find src -name '*.java')

echo "[3/6] d8"
$BT/d8 --lib "$AJAR" --min-api 26 --output out $(find out/classes -name '*.class')

echo "[4/6] package dex + assets"
python3 - <<'EOF'
import zipfile, shutil, os
shutil.copy('out/base.apk', 'out/unsigned.apk')
z = zipfile.ZipFile('out/unsigned.apk', 'a', zipfile.ZIP_DEFLATED)
z.write('out/classes.dex', 'classes.dex')
for root, dirs, files in os.walk('www'):
    for f in files:
        p = os.path.join(root, f)
        z.write(p, 'assets/' + p)
z.close()
print('packaged')
EOF

echo "[5/6] zipalign"
$BT/zipalign -f -p 4 out/unsigned.apk out/aligned.apk

echo "[6/6] sign"
KSPW=$(grep '^password:' ../KEYSTORE.txt | awk '{print $2}')
$BT/apksigner sign --ks ../baohao-release.jks --ks-key-alias baohao \
  --ks-pass "pass:$KSPW" --key-pass "pass:$KSPW" \
  --out ../BaoHao.apk out/aligned.apk
$BT/apksigner verify --print-certs ../BaoHao.apk | head -4
ls -la ../BaoHao.apk
echo BUILD_OK
