#!/usr/bin/env bash
flag="$HOME/.claude/.masontail-active"
[ -f "$flag" ] || exit 0

mode=$(head -n1 "$flag" | tr -d '[:space:]')

if [ -z "$mode" ] || [ "$mode" = "full" ]; then
    printf '\033[38;5;108m[MASONTail]\033[0m'
else
    printf '\033[38;5;108m[MASONTail:%s]\033[0m' "$(printf '%s' "$mode" | tr '[:lower:]' '[:upper:]')"
fi
