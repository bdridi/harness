# Bare identifiers and loose lists: evidence base for how an agent should name resources and group a report

Conventions used in these notes:
- **[SOLID]** = replicated experimental result. **[MIXED]** = one good study, or a real effect that depends on conditions. **[HEURISTIC]** = a design principle, without a controlled test of the rule itself.
- "→ Agent:" = one concrete design implication for an AI agent's answer.
- What was read is stated for each source: excerpts of the full text, or the abstract only. Written on 2026-12-22.

---

## 1. An identifier alone (`#254`, `FEAT-031`) against an identifier with words

### Takeaway
No study found compares ticket numbers with and without a title. The nearest evidence points the same way: names made of real words are understood faster than letters or abbreviations, and expanding an abbreviation helps a lot, but only when the words themselves are known to the reader.

### Cited Findings
- **[MIXED]** Hofmeister, Siegmund & Holt 2017, 72 professional C# developers, within subjects: with words as identifier names they found 19% more semantic defects per minute than with letters or abbreviations (p = .004). No difference between letters and abbreviations. The meaning of each variable was given in a comment above the code, so a legend at a distance did not cancel the cost. Limits given by the authors: only 33% of the records kept after filtering, short procedural code, German developers only; the fastest developers were less affected; abbreviations met every day may stop costing. A previous study (Lawrie et al.) found abbreviations closer to words. — [conference paper, excerpts read](https://www.se.cs.uni-saarland.de/publications/docs/HoSeHo17.pdf); [journal version, abstract read](https://link.springer.com/article/10.1007/s10664-018-9621-x)
  → Agent: put the words right beside the identifier, each time; a glossary of numbers at the top is a distant legend.
- **[MIXED]** Randomised trial 2022, 60 patients with heart failure, 3 US hospitals: 95% of ten medical terms understood when expanded, 62% when abbreviated (p < .001). The gain is concentrated on opaque abbreviations: HF 20% → 100%, HTN 23% → 97%. Two cases gain little: abbreviations already known (hrs, 93% → 100%) and expansions that are jargon themselves (MI → "myocardial infarction", 37% → 53%, not significant). — [JAMA Network Open, excerpts read](https://pmc.ncbi.nlm.nih.gov/articles/PMC9107024)
  → Agent: the slug uses words the reader knows. A slug made of internal jargon is another code.
- **[HEURISTIC]** "Recognition rather than recall" is one of the ten usability heuristics. The reason given: recognition offers more cues than recall, so memory is reached more easily. — [NN/g, excerpts read](https://www.nngroup.com/articles/recognition-and-recall/)
  → Agent: `#254` asks the reader to recall; `#254 retry-after-timeout` lets them recognise.
- **[SOLID]** Working memory holds about 3 to 5 meaningful units, and a unit counts as one only if the reader already knows it. — see `charge_cognitive_multimedia.md`, section on chunking.
  → Agent: six bare numbers in one report are six empty units to keep apart.

### Gaps
- No study found on issue numbers, requirement ids or commit hashes read by people. The best length for a slug (two to five words) is our choice.
- Repeating the slug at every mention costs words; no study found weighs that cost.

---

## 2. A report on several projects: grouped or loose

### Takeaway
Grouping by a category the reader knows speeds up search and helps recall, and a heading at each change of topic helps reading. Position is what counts: writing the category on each line of a loose list does not give the same gain. A false group is worse than none.

### Cited Findings
- **[SOLID]** Dumais, Cutrell & Chen 2001, four experiments, 18 to 20 people each, 30 web searches per person: results grouped by category were found faster than a list (F(1,86) = 38.1, p < .01). It stays true when the list gives the category name on each line, and when the grouped version loses its category names. Without the names, people opened more summaries to find their bearings (4.2 against 2.8 per query) and disliked the interface. Best case: groups with their name, and each item with its own description. A failure is reported: when an item could belong to two categories, people looked in the wrong one. — [paper, excerpts read](https://www.cs.ucdavis.edu/~hchen/paper/chi2001.pdf)
  → Agent: one block per project with its name as the heading, not a "project" column in a loose list. Each item in one group, the one where the reader would look for it.
- **[SOLID]** Topic-shift effect: sentences that open a new subtopic take longer to read than sentences that continue one. The effect disappears on a second reading of the same text. — [Hyönä 1995, abstract read](https://research.utu.fi/converis/portal/detail/Publication/1602586?lang=en_US); [Hyönä 1994, abstract read](https://research.utu.fi/converis/portal/detail/Publication/2151828?lang=en_US)
  → Agent: a loose report changes topic at almost every line; grouping brings that down to one change per project.
- **[MIXED]** Hyönä & Lorch 2004, eye tracking on multi-topic texts: headings at topic changes made topic sentences easier to process, and more topics appeared in the summaries written afterwards. — [abstract read](https://scholars.uky.edu/en/publications/effects-of-topic-headings-on-text-processing-evidence-from-adult-/)
  → Agent: name the project in a heading at each change; a blank line alone is not shown to be enough.
- **[SOLID]** Bower et al. 1969: word lists presented in an organised hierarchy were recalled 2 to 3 times better than in random order. The gain is smaller on recognition tests. — [abstract read](https://www.sciencedirect.com/science/article/pii/S0022537169801246)
- **[MIXED]** A direct comparison in 2008 found that organising a list by category improved recall but impaired recognition, and lowered the share of items recalled within each category. — [abstract read](https://link.springer.com/article/10.3758/pbr.15.2.302)
  → Agent: grouping helps to remember which projects matter, less so each line. The item to act on must also stand out by itself: accent, first group, "Your call".
- **[MIXED]** Menus, 36 people: marking groups visually gives the fastest search when the items really belong together; grouping unrelated items makes search far slower. — [CHI 2015, abstract read](https://dl.acm.org/doi/10.1145/2702123.2702177)
  → Agent: never an "Other" or "Misc" group to tidy up what is left.

### Gaps
- No study found on progress reports, or on reports written by AI agents. Everything here is transposed from web search, menus, expository texts and word lists.
- Putting first the groups that need the reader is our choice; the nearest support is that skimmers keep the beginnings (`lecture_divulgation_progressive.md`).
- Studies on switching between projects at work measure interruptions, not reading a mixed report; none was used here.
