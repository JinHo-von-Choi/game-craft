#!/usr/bin/env bash
# Links (or copies) this repository into the skill directories of the agents
# installed on this machine. Usage: ./install.sh [--copy] [--dir <skills dir>]...
set -euo pipefail

SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MODE="link"
TARGETS=()

while [ $# -gt 0 ]; do
  case "$1" in
    --copy) MODE="copy"; shift ;;
    --dir) TARGETS+=("$2"); shift 2 ;;
    -h|--help)
      echo "Usage: ./install.sh [--copy] [--dir <skills dir>]..."
      echo "  Default targets: ~/.claude/skills ~/.codex/skills ~/.agents/skills (only those that exist)"
      exit 0 ;;
    *) echo "unknown option: $1" >&2; exit 2 ;;
  esac
done

if [ ${#TARGETS[@]} -eq 0 ]; then
  for d in "$HOME/.claude/skills" "$HOME/.codex/skills" "$HOME/.agents/skills"; do
    [ -d "$d" ] && TARGETS+=("$d")
  done
fi

if [ ${#TARGETS[@]} -eq 0 ]; then
  echo "no skills directory found; pass --dir <path>" >&2
  exit 1
fi

for d in "${TARGETS[@]}"; do
  dest="$d/game-craft"
  if [ -e "$dest" ] && [ "$(readlink -f "$dest")" = "$SRC" ]; then
    echo "already installed: $dest"
    continue
  fi
  if [ -e "$dest" ]; then
    echo "exists, skipping (remove it first to reinstall): $dest"
    continue
  fi
  if [ "$MODE" = "copy" ]; then
    mkdir -p "$dest"
    cp -a "$SRC"/SKILL.md "$SRC"/NOTICE.md "$SRC"/LICENSE "$SRC"/references "$SRC"/scripts "$SRC"/agents "$dest"/
    echo "copied to $dest"
  else
    ln -s "$SRC" "$dest"
    echo "linked $dest -> $SRC"
  fi
done

node --test "$SRC"/scripts/tests/*.test.mjs > /dev/null 2>&1 && echo "self-test: pass" || echo "self-test: FAIL (run: node --test scripts/tests/*.test.mjs)"
