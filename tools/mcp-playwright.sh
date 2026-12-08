#!/usr/bin/env bash
# Arranca el servidor MCP de Playwright. Los clientes MCP lanzan el proceso sin
# cargar el shell del usuario, así que node/pnpm de nvm no están en el PATH.
cd "$(dirname "$0")/.." || exit 1
if ! command -v node >/dev/null 2>&1 && [ -s "${NVM_DIR:-$HOME/.nvm}/nvm.sh" ]; then
  . "${NVM_DIR:-$HOME/.nvm}/nvm.sh" >/dev/null 2>&1
  nvm use >/dev/null 2>&1 || nvm use default >/dev/null 2>&1
fi
export PATH="$HOME/.local/share/pnpm:$PATH"
exec pnpm exec playwright-mcp --browser chrome --caps vision "$@"
