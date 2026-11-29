#!/usr/bin/env bash
set -euo pipefail

BK="${1:-}"
if [[ -z "$BK" ]]; then
  echo "Uso: $0 <nombre-carpeta-backup>"
  echo "Ej: $0 react-app-2026-11-29-1430-enfoque-directorio"
  echo ""
  echo "Backups disponibles en el servidor:"
  ssh vps-wha-nuevo "ls -1dt /home/w1holis2all3/backups/react-app-* 2>/dev/null | head -10 | xargs -n1 basename"
  exit 2
fi

REMOTE="vps-wha-nuevo"
REMOTE_OWNER="w1holis2all3:w1holis2all3"
REMOTE_DEST="/home/w1holis2all3/public_html/react-app"
BACKUP_DIR="/home/w1holis2all3/backups/${BK}"

ssh "$REMOTE" "[ -f '${BACKUP_DIR}/index.html' ] && [ -d '${BACKUP_DIR}/assets' ]" \
  || { echo "ERROR: backup incompleto o inexistente en ${BACKUP_DIR}"; exit 3; }

echo "→ Vas a restaurar: ${BACKUP_DIR}"
read -r -p "Confirmar rollback? [y/N] " ok
[[ "$ok" == "y" || "$ok" == "Y" ]] || { echo "Cancelado."; exit 1; }

# Pre-rollback: respaldar el estado actual por las dudas.
STAMP="$(TZ='America/Argentina/Buenos_Aires' date +%Y-%m-%d-%H%M)"
PRE="/home/w1holis2all3/backups/react-app-${STAMP}-pre-rollback"
ssh "$REMOTE" "set -e
  mkdir -p '${PRE}'
  cp -p  '${REMOTE_DEST}/index.html' '${PRE}/index.html'
  cp -rp '${REMOTE_DEST}/assets'     '${PRE}/assets'
  echo 'Estado actual respaldado en ${PRE}'
  # Restaurar
  cp -p  '${BACKUP_DIR}/index.html'  '${REMOTE_DEST}/index.html'
  cp -rp '${BACKUP_DIR}/assets/.'    '${REMOTE_DEST}/assets/'
  chown -R ${REMOTE_OWNER} '${REMOTE_DEST}/index.html' '${REMOTE_DEST}/assets'
  find '${REMOTE_DEST}/assets' -type f -exec chmod 644 {} \;
  chmod 644 '${REMOTE_DEST}/index.html'
  ls -l '${REMOTE_DEST}/index.html'"

echo "✓ Rollback completo. (Estado previo en ${PRE}.)"
