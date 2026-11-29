#!/usr/bin/env bash
set -euo pipefail

MOTIVO="${1:-}"
if [[ -z "$MOTIVO" ]]; then
  echo "Uso: $0 <motivo-corto>  (ej: enfoque-directorio)"
  exit 2
fi

REMOTE="vps-wha-nuevo"
REMOTE_OWNER="w1holis2all3:w1holis2all3"
REMOTE_DEST="/home/w1holis2all3/public_html/react-app"
LOCAL_DIST="dist"

if [[ ! -f "package.json" ]] || [[ ! -f "vite.config.js" ]]; then
  echo "ERROR: ejecutar desde la raíz de wha-beta."; exit 3
fi
if [[ ! -f "${LOCAL_DIST}/index.html" ]] || [[ ! -d "${LOCAL_DIST}/assets" ]]; then
  echo "ERROR: no encuentro dist/. Corré 'npm run build' primero."; exit 4
fi

STAMP="$(TZ='America/Argentina/Buenos_Aires' date +%Y-%m-%d-%H%M)"
BACKUP_DIR="/home/w1holis2all3/backups/react-app-${STAMP}-${MOTIVO}"

echo "→ hora ART: $(TZ='America/Argentina/Buenos_Aires' date)"
echo "→ último commit local: $(git log -1 --oneline)"
echo "→ backup remoto: ${BACKUP_DIR}"
read -r -p "Continuar con deploy? [y/N] " ok
[[ "$ok" == "y" || "$ok" == "Y" ]] || { echo "Cancelado."; exit 1; }

ssh "$REMOTE" "set -e
  mkdir -p '${BACKUP_DIR}'
  cp -p '${REMOTE_DEST}/index.html' '${BACKUP_DIR}/index.html'
  if [ -d '${REMOTE_DEST}/assets' ]; then
    cp -rp '${REMOTE_DEST}/assets' '${BACKUP_DIR}/assets'
  fi
  echo 'Backup creado en ${BACKUP_DIR}'"

# Sube assets primero (nuevo hash), después index.html (apunta al nuevo hash).
scp -rp "${LOCAL_DIST}/assets/." "${REMOTE}:${REMOTE_DEST}/assets/"
scp -p  "${LOCAL_DIST}/index.html" "${REMOTE}:${REMOTE_DEST}/index.html"

ssh "$REMOTE" "set -e
  chown -R ${REMOTE_OWNER} '${REMOTE_DEST}/index.html' '${REMOTE_DEST}/assets'
  find '${REMOTE_DEST}/assets' -type f -exec chmod 644 {} \;
  chmod 644 '${REMOTE_DEST}/index.html'
  echo '→ Permisos OK.'
  echo '→ index.html publicado:'
  ls -l '${REMOTE_DEST}/index.html'"

echo ""
echo "✓ Deploy completo. Backup: ${BACKUP_DIR}"
echo "  Rollback: ./rollback-react-app.sh react-app-${STAMP}-${MOTIVO}"
