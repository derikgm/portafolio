#!/usr/bin/env bash
# Despliega el portafolio a GitHub Pages (rama gh-pages).
# Uso: ./deploy.sh
set -euo pipefail

BASE_HREF="/portafolio/"
DIR_BUILD="dist/portafolio/browser"

echo "1/3 Construyendo con base href $BASE_HREF ..."
npm run build -- --base-href="$BASE_HREF"

echo "2/3 Preparando rama gh-pages en /tmp ..."
WORK="/tmp/opencode/ghp-work"
rm -rf "$WORK"
mkdir -p "$WORK"
cd "$WORK"
git init -b gh-pages -q
git remote add origin git@github.com:derikgm/portafolio.git
cp -r "$OLDPWD/$DIR_BUILD/." .
touch .nojekyll
git add -A
git -c user.name=derikzgm -c user.email=derikzgm@gmail.com \
  commit -q -m "Deploy: $(date '+%Y-%m-%d %H:%M')"

echo "3/3 Subiendo a GitHub Pages ..."
git push --force origin gh-pages

echo "Listo: https://derikgm.github.io/portafolio/"
