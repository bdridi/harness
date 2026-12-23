#!/bin/bash
# Asks the questions to /digest, in parallel, then prints every answer one after the other.
# From the repository's root, with W=workshop/digest/eval:
#   $W/run.sh en                  every question, in English
#   $W/run.sh fr                  every question, in French
#   $W/run.sh fr compare alone    one or more tasks
#   $W/run.sh en 7 24             one or more questions, by number (same numbers in both languages)
# Settings: MODEL=opus PARALLEL=8 $W/run.sh en
here=$(cd "$(dirname "$0")" && pwd)   # the questions and the results stay beside this script
cd "$here/../../.." || exit 1
export MODEL=${MODEL:-sonnet}

if [ "$1" = --one ]; then            # internal: one question, its answer in $EVAL_TMP/<number>
  IFS='|' read -r n task _ question < <(sed -n "$2p" "$EVAL_TMP/list" | sed 's/ *| */|/g')
  ask() { claude -p "$@" --model "$MODEL" --allowedTools "Read,Grep,Glob" </dev/null 2>>"$EVAL_TMP/$n.err"; }
  if [ "$task" = alone ]; then
    id=$(uuidgen | tr 'A-Z' 'a-z')
    ask "$question" --session-id "$id" >"$EVAL_TMP/$n.long" && ask "/digest" --resume "$id" >"$EVAL_TMP/$n"
  elif [ "$task" = unfold ]; then      # "question >> reply": the reply is sent as a second turn
    id=$(uuidgen | tr 'A-Z' 'a-z')
    ask "/digest ${question%% >> *}" --session-id "$id" >"$EVAL_TMP/$n" &&
      printf '\n[reply: %s]\n\n' "${question##* >> }" >>"$EVAL_TMP/$n" &&
      ask "${question##* >> }" --resume "$id" >>"$EVAL_TMP/$n"
  else
    ask "/digest $question" >"$EVAL_TMP/$n"
  fi || { echo "FAILED"; cat "$EVAL_TMP/$n.err"; } >>"$EVAL_TMP/$n"
  echo "  done: $n ($task)" >&2
  exit 0
fi

lang=$1
case $lang in
  en|fr) shift ;;
  *) echo "Choose the language of the questions: run.sh en | fr [tasks or numbers]" >&2; exit 1 ;;
esac

export EVAL_TMP; EVAL_TMP=$(mktemp -d)
trap 'rm -rf "$EVAL_TMP"' EXIT
grep -v '^#' "$here/questions.$lang.txt" | grep . | awk '{print NR " | " $0}' |
  awk -F' [|] ' -v wanted="$*" 'BEGIN{n=split(wanted,w," ")} {ok=(n==0); for(i in w) if($1==w[i]||$2==w[i]) ok=1; if(ok) print}' \
  >"$EVAL_TMP/list"
total=$(wc -l <"$EVAL_TMP/list" | tr -d ' ')
[ "$total" = 0 ] && { echo "No question matches: $*" >&2; exit 1; }
echo "$total question(s), $lang, model ${MODEL}..." >&2
seq "$total" | xargs -P "${PARALLEL:-6}" -n 1 "$here/run.sh" --one

mkdir -p "$here/results"
out="$here/results/$(date +%Y-%m-%d_%H%M%S)_$lang.md"
rule=$(printf '━%.0s' $(seq 72))
while IFS= read -r line; do
  IFS='|' read -r n task form question < <(echo "$line" | sed 's/ *| */|/g')
  printf '\n%s\n %s · %s · expected: %s\n %s\n%s\n\n' "$rule" "$n" "$task" "$form" "$question" "$rule"
  [ -f "$EVAL_TMP/$n.long" ] && printf '[first answer: %s words, /digest answer: %s words]\n\n' \
    "$(wc -w <"$EVAL_TMP/$n.long" | tr -d ' ')" "$(wc -w <"$EVAL_TMP/$n" | tr -d ' ')"
  cat "$EVAL_TMP/$n"
done <"$EVAL_TMP/list" | tee "$out"
printf '\nSaved in %s\n' "$out" >&2
