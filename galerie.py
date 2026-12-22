#!/usr/bin/env python3
"""Affiche le catalogue en vignettes dans le terminal :  ./galerie.py   ou   ./galerie.py compare decide
Les noms et les questions viennent de catalogue.md ; seules les vignettes sont ici."""
import pathlib, re, sys, textwrap

CATALOGUE = pathlib.Path(__file__).parent / ".claude/skills/digest/catalogue.md"
LARGEUR, ECART = 22, 4
# █ : l'accent · ░ : le reste
VIGNETTES = {
"Sentence": "██████████████████\n░░░░░░░░░░░",
"Key figure": "███  ▲ +62 %\n███\n░░░░░░░░",
"Reference table": "████████ │ ██████\n░░░░░    │ ░░░\n░░░░░░░  │ ░░░░\n░░░░     │ ░░",
"Sheet": "████\n  ░░░░  ░░░░░░░░░░\n  ░░    ░░░░░░\n  ░░░   ░░░░░░░░",
"List": "• ░░░░░░░░░░░░░\n• ░░░░░░░░\n• ░░░░░░░░░░░░░░░",
"Glossary": "████  ░░░░░░░░░░░░\n      ░░░░░░░\n██    ░░░░░░░░░░",
"Options × criteria": "       ░░░  ░░░  ░░░\n████    ●    ●    ●\n░░░░    ●    ○    ○\n░░░░    ○    ●    ○",
"Before / after": "░░░░░░░   ░░░░░░░\n░░░░░   → █████\n░░░░░░░   ░░░░░░░",
"Aligned bars": "░░░  ■■■■■■■■■■■■ ◀\n░░   ■■■■■■\n░░░░ ■■■\n░░   ■",
"Line": "░ ■■■■■■■■■\n░ ■■■■■■■\n░ ■■■■ ◀\n░ ■■",
"Two-axis matrix": "         │\n  █      │   ░\n─────────┼─────────\n     ░   │ ░    ░",
"Heat grid": "░░  ░  ░  ▒  ░\n░░  ░  ░  █  ▒  ◀\n░░  ░  ░  █  ░",
"Annotated diff": "  ░░░░░░░░░░░\n- ░░░░░░░░\n+ ██████████████\n  ░░░░░░",
"Numbered steps": "1  ░░░░░░░░░░░\n2  ░░░░░░░░░░░░░\n3  ░░░░░░░",
"Swimlanes": "░░░░  │ ░░░░  │ ░░░░\n████  │       │\n      │ ░░░░  │\n      │       │ ░░░░",
"Sequence": "░░░       ░░░    ░░░\n ├────────▶│      │\n │         ├─────▶│\n │◀────────┤      │",
"Timeline": "14:02  ░░░░░░░░\n14:05  ░░░░░\n14:11  ████████ ◀\n14:18  ░░░░░░",
"Path": "░░░░  ░░░░░░░░░\n░░░░  ░░░░░░\n████  ░░░░░░░░ ◀\n·  ·  ░░░░░",
"Map": "░░░░\n └─▶ ████\n      ├─▶ ░░░░\n      └─▶ ░░░░░░",
"Hierarchy": "████\n├─ ░░░░\n│  └─ ░░░\n└─ ░░░░░",
"States": "░░░░ ──▶ ████ ──▶ ░░░\n  │\n  └────▶ ░░░░",
"Loops": "░░░░░░░░░  ░░░░░\n  ░░░░░░░  ░░░░░\n    █████  ░░░░░",
"Causal chain": "████ ◀\n └─▶ ░░░░\n      └─▶ ░░░░\n           └─▶ ░░░░",
"Worked example": "░░░░░   120\n░░░     ░░ ──▶ ░░░\n░░░░    ░░ ──▶ ░░░\n░░░░░   ███",
"Recommendation": "████████████████████\n░░░░░░░░░░░░░░\n░░░░░░░░░",
"Decision tree": "░░░░░░ ?\n├─ ░░ ──▶ ████\n└─ ░░ ──▶ ░░░░ ?\n          └─ ░░░",
"Decision table": "░░   ░░  │ ░░░░░░\n●    ●   │ ██████\n●    ○   │ ░░░\n○    ○   │ ░░",
"For and against": "+  ░░░░░░░░░░░\n-  ████████████ ◀\n-  ░░░░░░░",
"Evidence beside the claim": "██████  ←  ░░░░░░░░\n░░░░░   ←  ░░░░░",
"Checklist": "✓  ░░░░░░░░░░\n✓  ░░░░░░\n·  ░░░░░░░░░\n⚠  ████████",
"Annotated screenshot": "░░░░░░░░░  ░░░░░░░\n       ░░  ██████ ◀\n░░░░░░░░░",
"Status line": "████ │ ░░░░ │ · · ·",
"Progress board": "░░░░░   ░░░\n░░░░    ████ ◀\n░░░░░░  ░░░",
"Mockup": "░░░░░░░░\n  ░░░░░░        ░░\n  ░░░░          ░░\n  [ ░░░░ ]  [ ██ ]",
}

couleur = sys.stdout.isatty()
def style(code, texte): return f"\033[{code}m{texte}\033[0m" if couleur else texte
def peindre(texte):
    texte = re.sub(r"[█■◀]+", lambda m: style("34", m[0]), texte)
    return re.sub(r"░+", lambda m: style("90", m[0]), texte)

taches, courante = [], None
for ligne in CATALOGUE.read_text().splitlines():
    if ligne.startswith("## "):
        courante = (ligne[3:], []); taches.append(courante)
    elif (m := re.match(r"\*\*([^*]+)\*\* · ([^(]+)", ligne)) and courante:
        courante[1].append((m[1], m[2].strip()))

noms = {nom for _, formes in taches for nom, _ in formes}
for nom in noms - VIGNETTES.keys(): print(f"vignette manquante : {nom}", file=sys.stderr)
for nom in VIGNETTES.keys() - noms: print(f"forme absente du catalogue : {nom}", file=sys.stderr)

choix = [c.lower() for c in sys.argv[1:]]
for tache, formes in taches:
    if choix and not any(tache.lower().startswith(c) for c in choix): continue
    print("\n" + style("1;34", tache) + "\n" + style("90", "─" * (3 * LARGEUR + 2 * ECART)))
    for i in range(0, len(formes), 3):
        rangee = formes[i:i + 3]
        dessins = [VIGNETTES.get(nom, "?").split("\n") for nom, _ in rangee]
        haut = max(map(len, dessins))
        titres = [textwrap.wrap(nom, LARGEUR) for nom, _ in rangee]
        questions = [textwrap.wrap(q, LARGEUR) for _, q in rangee]
        blocs = [(dessins, peindre), (titres, lambda t: style("1", t)), (questions, lambda t: style("90", t))]
        for textes, peintre in blocs:
            for l in range(max(map(len, textes))):
                cases = [t[l] if l < len(t) else "" for t in textes]
                print((" " * ECART).join(peintre(c) + " " * (LARGEUR - len(c)) for c in cases).rstrip())
            if peintre is peindre: print()
        print()
