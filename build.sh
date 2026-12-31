set -e
cd "$(dirname "$0")"
BT=tools/android-14; AJ=tools/android-34/android.jar
python3 junta.py
rm -rf out; mkdir -p out/c out/d
$BT/aapt2 compile --dir app/res -o out/res.zip
$BT/aapt2 link -o out/u.apk -I $AJ --manifest app/AndroidManifest.xml -A app/assets out/res.zip
javac -g:none -encoding UTF-8 -source 8 -target 8 -bootclasspath $AJ -d out/c app/src/br/qgdigital/soldesfiladeiro/*.java
$BT/d8 --lib $AJ --min-api 24 --output out/d out/c/br/qgdigital/soldesfiladeiro/*.class
(cd out/d && zip -q ../u.apk classes.dex)
$BT/zipalign -f -p 4 out/u.apk out/a.apk
[ -f solhorda.keystore ] || keytool -genkeypair -keystore solhorda.keystore -storepass android -keypass android -alias solhorda -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Sol Horda,O=QG Digital,C=BR"
$BT/apksigner sign --ks solhorda.keystore --ks-pass pass:android --key-pass pass:android --ks-key-alias solhorda --v4-signing-enabled false --out SolDesfiladeiro.apk out/a.apk
$BT/apksigner verify SolDesfiladeiro.apk && $BT/aapt2 dump badging SolDesfiladeiro.apk | head -4
