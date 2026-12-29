#!/bin/bash
# Double-click to start the game.
cd "$(dirname "$0")" || exit 1
PATH="$PATH:/usr/local/bin:/opt/homebrew/bin"
if ! command -v node >/dev/null; then
  echo; echo "  This game needs Node.js, which is free. Opening the download page now."
  echo "  Install it, then double-click this file again."; echo
  open "https://nodejs.org/en/download" 2>/dev/null
  read -r -p "  Press Return to close. "; exit 1
fi
node play.mjs --open
read -r -p "  The game has stopped. Press Return to close. "
