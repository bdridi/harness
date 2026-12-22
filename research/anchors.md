# Anchors: the finding behind each rule of the skill

For building and changing the skill only. `/digest` never reads this file. Each bold term in `SKILL.md` has one row here.

"Report" is `Sciences cognitives et réponses visuelles.md`; the reliability is the report's own. No study found tests these
rules on an AI agent's answers: every rule is a transposition.

| Anchor in SKILL.md | Finding | Reliability | Source | Report section |
| --- | --- | --- | --- | --- |
| Inverted pyramid | Skimmers keep the top of the page and the start of paragraphs; conclusion first is faster and preferred, results differ on learning | mixed | Duggan & Payne 2009; DeAngelo & Yegiyan 2019; Kleemans et al. 2018 | À 238 mots par minute |
| Resumption cue | After an interruption, a salient cue helps the reader resume; a discreet one does not | solid in the lab | Altmann & Trafton 2004; Trafton et al. 2005 | « Vue d'ensemble d'abord » |
| Cognitive fit | Tables serve exact values, graphs serve trends: the form must match the task | solid | Vessey 1991 | Un schéma bat un texte |
| Signaling | Marking what matters helps retention (g = 0.53) and transfer (g = 0.33) | solid, small to medium | Schneider et al. 2018 | Les principes de Mayer |
| Spatial contiguity | Keeping linked elements together helps (g = 0.63), with recent failed replications; direct labels beat legends | mixed; solid for labels | Schroeder & Cenkci 2018; Franconeri et al. 2021 | La mémoire tient 4 éléments ; Les principes de Mayer |
| Position on a common scale | The most precise way to compare two values | solid for that task | Cleveland & McGill 1984; Heer & Bostock 2010 | Le bon graphique |
| Coherence | Interesting but off-topic content harms learning (g = -0.33, then -0.16) | solid for the direction, mixed for the size | Sundararajan & Adesope 2020; 2026 meta-analysis | Les principes de Mayer |
| Redundancy | Word-for-word duplication harms, mostly on complex content | mixed | Adesope & Nesbit 2012 | La mémoire tient 4 éléments |
| Recognition over recall | A design heuristic (Nielsen), not a study. Close evidence: developers find defects about 20% faster with words than with letters or abbreviations as names; patients understand 95% of a record with its abbreviations expanded, against 62% | mixed: no study found on issue numbers | [Hofmeister et al.](https://dl.gi.de/items/5c324e7a-ff30-4837-b92a-1dbdf018f4ce/full); [clinical trial 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9107024) | not in the report: added 2026-12-22, from abstracts |
| Semantic grouping | Search results grouped by category are scanned faster than a list, even when the list gives each item its category; best with both the category and the item's title. Organised lists are recalled 2 to 3 times better. Grouping unrelated items slows the reader | solid for search and recall; untested on reports | [Dumais et al. 2001](https://www.cs.ucdavis.edu/~hchen/paper/chi2001.pdf); [Bower et al. 1969](https://www.sciencedirect.com/science/article/pii/S0022537169801246); [menus, CHI 2015](https://dl.acm.org/doi/10.1145/2702123.2702177) | not in the report: added 2026-12-22, from abstracts |
| Overreliance | Long explanations raise confidence, not accuracy; first-person uncertainty reduces overreliance; visual confidence indicators increase agreement with wrong outputs | solid; contested for indicators | Steyvers et al. 2025; Kim et al. 2024; 2026 preregistered study | Sur les sorties de LLM |
| Information scent | A rich view helps when its labels predict the content, and slows the reader otherwise | solid, small samples | Pirolli et al. 2003 | « Vue d'ensemble d'abord » |

## Rules with no anchor, on purpose

| Rule | Where it comes from |
| --- | --- |
| 150 words at most | Our choice, from the reading rate of 238 words a minute (Brysbaert 2019). No study gives a threshold |
| One form per answer | Our choice, after the first trials |
| A decision with two cases or more: tree or table; otherwise one action | Decision trees and tables beat prose for conditional logic (Wright & Reid 1973; Kammann 1975, solid); the threshold of two is ours, and so is the single action, after the trials |
| Status only when it changes what the person does | Our choice, after the 32 trials: it was in nearly every answer. The research supports stating uncertainty, not when to leave it out: watch that a real doubt is never dropped |
| No closed frame, 72 columns | Terminal constraint |

## Emojis: none, except four signs

Searched on 2026-12-22, from abstracts and excerpts only. No study found on emojis heading titles or bullets in AI answers.

| Finding | Source |
| --- | --- |
| An emoji replacing a noun is read more slowly (about 800 ms against 456 ms); comprehension does not drop | [self-paced reading, 2022](https://www.sciencedirect.com/science/article/pii/S074756322100399X) |
| An emoji with the same meaning speeds up the target word, but the whole sentence takes longer | [eye tracking, 2021](https://link.springer.com/article/10.3758/s13423-020-01864-y) |
| People read the same emoji differently, and the text around it does not help much (2,482 participants) | [ICWSM 2017](https://ojs.aaai.org/index.php/ICWSM/article/download/14901/14751) |
| In a chatbot, satisfaction often rises; trust rises in one study, does not move in another | [2025](https://link.springer.com/article/10.1007/s43039-025-00126-w), [2024](https://icom.tandfonline.com/doi/full/10.1080/10510974.2024.2363259), [2024](https://ceur-ws.org/Vol-3634/paper4.pdf) |

The exception (`✓ ✗ ⚠ ℹ`) is the author's choice. It leans on pop-out: a unique, rare sign is spotted fast (Treisman &
Gelade 1980; Wolfe & Horowitz 2017). `✓` is limited to what was observed, because visual confidence indicators increase
agreement with wrong outputs. One-column signs, not `✅ ❌`, so that drawings stay aligned.

## Forms added from the research, after the first 31

| Form | Finding | Reliability | Source |
| --- | --- | --- | --- |
| Worked example | A complete, correct example helps novices (g = 0.48) | solid for school mathematics; not shown for adult professionals | Barbieri et al. 2023 |
| For and against | Contrastive explanations reduce overreliance on a wrong AI, but do not beat reading the sources | one study | Si et al. 2024 |
| Heat grid | For an overall pattern across many cells, a shaded grid is legitimate; for a precise gap, aligned bars | solid for the principle, untested with characters | Franconeri et al. 2021 |

Left out: the dependency matrix (contradictory studies, too wide for a terminal), the pie (bars with percentages do the job).

## Terms never to use as anchors

They call up a myth or a misreading: learning styles, 7 ± 2, cone of experience, "a picture is worth a thousand words",
Hick's law for "fewer options". See the report, « Dix idées reçues ».
