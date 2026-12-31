# Publica uma versao nova e avisa quem ja tem o jogo.
# uso: bash publicar.sh "Novidade 1" "Novidade 2"
# Primeiro sobe o APK; depois o versao.json apontando pro commit do APK, assim o
# jogo nunca baixa um arquivo pela metade nem um antigo que ficou guardado na rede.
set -e
cd "$(dirname "$0")"
C=$(grep -o 'versionCode="[0-9]*"' app/AndroidManifest.xml | grep -o '[0-9]*')
N=$(grep -o 'versionName="[^"]*"' app/AndroidManifest.xml | cut -d'"' -f2)
git ls-files -o --exclude-standard | grep -i keystore && { echo "tem chave na pasta, parei"; exit 1; } || true
git add -A
git diff --cached --name-only | grep -i keystore && { echo "tem chave no commit, parei"; exit 1; } || true
git commit -qm "$N: $1"
git push -q
H=$(git rev-parse HEAD)
python3 - "$C" "$N" "$H" "$@" <<'P'
import sys,json,hashlib
c,n,h,*nov=sys.argv[1:]
b=open('SolDesfiladeiro.apk','rb').read()
json.dump({"codigo":int(c),"nome":n,"apk":"https://raw.githubusercontent.com/QG-Digital/sol-desfiladeiro/%s/SolDesfiladeiro.apk"%h,"tamanho":len(b),"sha256":hashlib.sha256(b).hexdigest(),"novidades":nov},open('versao.json','w'),ensure_ascii=False,indent=1)
P
git add versao.json
git commit -qm "$N: avisa o jogo da versao nova"
git push -q
echo "publicado $N ($C)"
