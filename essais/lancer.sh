#!/bin/bash
# Pose les questions de questions.txt à /digest, en parallèle, puis affiche toutes les réponses à la suite.
#   essais/lancer.sh                 tout
#   essais/lancer.sh comparer seul   une ou plusieurs tâches
#   essais/lancer.sh 7 24            une ou plusieurs lignes, par numéro
# Réglages : MODEL=opus PARALLELE=8 essais/lancer.sh
cd "$(dirname "$0")/.." || exit 1
export MODEL=${MODEL:-sonnet}

if [ "$1" = --une ]; then            # usage interne : une question, sa réponse dans $TMP_ESSAIS/<n>
  IFS='|' read -r n tache _ question < <(sed -n "$2p" "$TMP_ESSAIS/liste" | sed 's/ *| */|/g')
  poser() { claude -p "$@" --model "$MODEL" --allowedTools "Read,Grep,Glob" </dev/null 2>>"$TMP_ESSAIS/$n.err"; }
  if [ "$tache" = seul ]; then
    id=$(uuidgen | tr 'A-Z' 'a-z')
    poser "$question" --session-id "$id" >"$TMP_ESSAIS/$n.long" && poser "/digest" --resume "$id" >"$TMP_ESSAIS/$n"
  else
    poser "/digest $question" >"$TMP_ESSAIS/$n"
  fi || { echo "ÉCHEC"; cat "$TMP_ESSAIS/$n.err"; } >>"$TMP_ESSAIS/$n"
  echo "  fini : $n ($tache)" >&2
  exit 0
fi

export TMP_ESSAIS; TMP_ESSAIS=$(mktemp -d)
trap 'rm -rf "$TMP_ESSAIS"' EXIT
grep -v '^#' essais/questions.txt | grep . | awk '{print NR " | " $0}' |
  awk -F' [|] ' -v choix="$*" 'BEGIN{n=split(choix,c," ")} {ok=(n==0); for(i in c) if($1==c[i]||$2==c[i]) ok=1; if(ok) print}' \
  >"$TMP_ESSAIS/liste"
total=$(wc -l <"$TMP_ESSAIS/liste" | tr -d ' ')
[ "$total" = 0 ] && { echo "Aucune question ne correspond à : $*"; exit 1; }
echo "$total question(s), modèle ${MODEL}…" >&2
seq "$total" | xargs -P "${PARALLELE:-6}" -n 1 "essais/lancer.sh" --une

mkdir -p essais/resultats
sortie="essais/resultats/$(date +%Y-%m-%d_%H%M%S).md"
trait=$(printf '━%.0s' $(seq 72))
while IFS= read -r ligne; do
  IFS='|' read -r n tache forme question < <(echo "$ligne" | sed 's/ *| */|/g')
  printf '\n%s\n %s · %s · attendu : %s\n %s\n%s\n\n' "$trait" "$n" "$tache" "$forme" "$question" "$trait"
  [ -f "$TMP_ESSAIS/$n.long" ] && printf '[réponse de départ : %s mots, réponse de /digest : %s mots]\n\n' \
    "$(wc -w <"$TMP_ESSAIS/$n.long" | tr -d ' ')" "$(wc -w <"$TMP_ESSAIS/$n" | tr -d ' ')"
  cat "$TMP_ESSAIS/$n"
done <"$TMP_ESSAIS/liste" | tee "$sortie"
printf '\nEnregistré dans %s\n' "$sortie" >&2
