# Reading speed, skimming, text structure and progressive disclosure: evidence base for how an agent should present answers

Conventions used in these notes:
- **[SOLID]** = meta-analysis or replicated experimental result. **[MIXED]** = real effect but strongly moderated, or results diverge between studies. **[CONTESTED]** = meta-analyses or reviews disagree, or the claim is a heuristic without controlled validation. **[PRACTITIONER]** = industry research (NN/g), not peer reviewed.
- "→ Agent:" = one concrete design implication for an AI agent's answer.
- Where I read only an abstract or a secondary description, I say so. Numbers not found in a source I could open are listed under Gaps, not asserted.

---

## 1. Reading rate, speed reading, and what skimming costs

### Takeaway
Adults read English non-fiction silently at about 238 words per minute (most between 175 and 300), and there is no technique that doubles this without losing comprehension. Skimming at 2 to 4 times that rate works as a triage strategy: under time pressure readers keep the main ideas better than details or inferences, and they concentrate on the start of the text and the start of each paragraph.

### Cited Findings
- **[SOLID]** Meta-analysis of 190 studies (18,573 participants): mean silent reading rate in English is 238 wpm for non-fiction and 260 wpm for fiction; reading aloud is 183 wpm (77 studies, 5,965 participants). Most adults fall in 175–300 wpm for non-fiction, 200–320 wpm for fiction. The fiction/non-fiction gap is predicted by word length. — [Brysbaert 2019, J. Memory and Language 109:104047](https://www.sciencedirect.com/science/article/pii/S0749596X19300786); [OSF preprint record](https://osf.io/3wfas)
  → Agent: budget answers in reader time. A 500-word answer costs about 2 minutes of full reading, 1,000 words about 4 minutes; treat length as a cost the reader pays.
- **[SOLID]** The widely quoted 300 wpm is an overestimate; Brysbaert's figure is about 20% lower. Rates are lower for children, older adults and readers with English as a second language. — [Brysbaert 2019](https://www.sciencedirect.com/science/article/pii/S0749596X19300786)
  → Agent: for a non-native reader, assume a rate at or below the bottom of the 175–300 range and shorten accordingly.
- **[SOLID]** The estimates hold for readers who stay on task; short passages give very variable rates (about 100 to nearly 400 wpm across studies), longer texts cluster near the mean. — [BPS Research Digest summary of Brysbaert 2019](https://www.bps.org.uk/research-digest/most-comprehensive-review-date-finds-average-persons-reading-speed-slower); [SASC guidance 2020 summarising the paper](https://sasc.org.uk/media/yovdkkvo/reading-and-writing-speeds-guidance-sasc-june-2020.pdf)
  → Agent: 238 wpm is an upper bound for a distracted reader in a work session, not a planning average.
- **[SOLID]** Reading rates in other languages are predicted by how many words the language needs for the same message; the BPS summary reports 278 wpm in five Spanish studies versus 236 wpm in 144 English studies, with too few non-English studies for firm conclusions. — [Brysbaert 2019](https://www.sciencedirect.com/science/article/pii/S0749596X19300786); [BPS Research Digest](https://www.bps.org.uk/research-digest/most-comprehensive-review-date-finds-average-persons-reading-speed-slower)
  → Agent: time to read the same information differs less across languages than wpm suggests; do not rescale length targets by language.
- **[SOLID]** Review in Psychological Science in the Public Interest: there is a speed/accuracy trade-off; readers are unlikely to double or triple speed (e.g. 250 to 500–750 wpm) and understand as well. A normal pace for most readers is 200–400 wpm. Reading speed is tied to language skill, not to eye-movement control. — [Rayner, Schotter, Masson, Potter & Treiman 2016](https://journals.sagepub.com/doi/full/10.1177/1529100615623267)
  → Agent: the reader cannot speed up to match the agent's output; the only lever is to make them read fewer words.
- **[SOLID]** Skimming can be 2 to 4 times faster than normal reading, with lower comprehension. It is acceptable when the reader already knows the material or seeks one specific item. — [Rayner et al. 2016](https://journals.sagepub.com/doi/full/10.1177/1529100615623267)
  → Agent: design the answer so that a skim gets the decision-relevant content; assume skim first, read second.
- **[MIXED]** Masson 1982 (4 experiments, 330 undergraduates): as rate rose from 225 to 600 wpm, recognition of important and unimportant information fell by about the same amount; skimmers could not perceptually select the relevant parts, though gist-relevant statements were verified faster. — [Masson 1982, abstract](https://psycnet.apa.org/record/1983-02615-001)
  → Agent: readers cannot find the important sentences by themselves in undifferentiated prose; the writer must mark them.
- **[MIXED]** Duggan & Payne 2009 (expository texts, time for only half of each document): skimming the whole text gave better memory for important ideas than reading half of it linearly, but no gain for details or for inferences. Experiment 2: skimming was no better than reading the first or second half of every paragraph. With a website-like hierarchical layout the advantage depended on the links between pages. Skimmers spent more time on text early in the paragraph, near the top of the page, and on early pages. Interpreted as "satisficing": leave a section when the rate of information gain drops below a threshold. — [Duggan & Payne 2009, J. Exp. Psychol.: Applied 15(3):228–242](https://psycnet.apa.org/record/2009-14440-004); [author manuscript](https://files01.core.ac.uk/download/pdf/161909638.pdf)
  → Agent: put the conclusion first in the answer and the point first in each paragraph; anything that must be inferred from several places will be lost by a skimmer, so state it outright.
- **[MIXED]** Re-analysis of the eye-tracking data: readers did direct attention to the more important information and this improved later memory for meaning; gaze patterns on paragraphs and pages fit the satisficing account. — [Duggan & Payne 2011, CHI '11](https://dl.acm.org/doi/10.1145/1978942.1979114)
  → Agent: each paragraph should deliver its value in its first lines, because the reader leaves when value per line drops.
- **[MIXED]** An earlier study by the same authors, as described in a doctoral thesis, found that skimmers were more likely to accept incorrect inference statements as true. — [Rodgers 2015, UCL Institute of Education thesis](https://discovery.ucl.ac.uk/id/eprint/10019882/1/RODGERS,%20J.pdf)
  → Agent: a skimmed answer can leave a confident wrong impression; state limits and negations explicitly and near the claim.
- **[SOLID]** Eye-movement study of one page: skimming showed longer saccades, shorter fixations, more word skipping and lower comprehension; thorough reading showed more rereading and higher comprehension. — [Strukelj & Niehorster 2018, J. Eye Movement Research 11(1)](https://www.mdpi.com/1995-8692/11/1/1)
  → Agent: for content that must be understood exactly (a command, a risk), keep it short enough that thorough reading is cheap.
- **[MIXED]** In a hyperlink study, comprehension loss under skimming fell on information rated unimportant more than on important information; visible signals (links) helped readers find important text. — [Fitzsimmons, Jayes, Weal & Drieghe 2022, PLOS ONE](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0263669)
  → Agent: visual emphasis is read as "this matters"; use it only on what does.
- **[CONTESTED]** Whether faster individuals understand less: Brysbaert's review found mixed results, and a 2026 study reports no significant correlation between natural reading rate and comprehension. The trade-off holds within a person who is pushed faster, not clearly between people. — [Testing the Speed-Accuracy Trade-Off in Reading, Scientific Studies of Reading 2026](https://www.tandfonline.com/doi/full/10.1080/10888438.2025.2612649)
  → Agent: do not infer from a fast reader that less care is needed.

### Inferences
- An agent can write hundreds of words per second; the reader absorbs about 4 per second at best. Every extra 100 words costs the reader roughly 25 seconds of full reading. Output volume is free for the agent and expensive for the reader.
- Masson and Duggan & Payne disagree on whether skimmers can select important content. The reconciliation supported by both: readers select by position (beginnings) and by signals, not by recognising importance in running text. So position and signals are the writer's two controls.
- Skimming protects main ideas and drops inferences. An answer whose key point emerges only from combining paragraphs will fail for a skimming reader.

### Gaps
- Exact second-language reading rates from Brysbaert 2019 (the paper gives figures, but I could only confirm "lower" from the abstract).
- Skimming rates of 450–600 wpm for college students are quoted by a university teaching centre citing Rayner 2016 and Carver; I did not verify them in a primary source: [Wake Forest CAT](https://cat.wfu.edu/resources/workload/estimationdetails).
- No study found measuring reading rate or comprehension specifically on AI-generated chat answers.

---

## 2. On-screen reading behaviour: NN/g eye-tracking and screen versus paper

### Takeaway
NN/g's claims (people scan, attention concentrates top and left, headings change the scan pattern) are consistent with the peer-reviewed skimming literature but rest on industry studies with limited published methods; the "20–28% of words read" figure is a calculation, not a measurement. Peer-reviewed meta-analyses show a small comprehension deficit on screens (g about −0.21 to −0.25), concentrated in expository text and time-pressured reading, with some overconfidence.

### Cited Findings
- **[PRACTITIONER]** F-pattern: in a 2006 eye-tracking study NN/g "recorded how 232 users looked at thousands of Web pages"; the dominant pattern was two horizontal sweeps near the top then a vertical scan down the left. NN/g itself calls it "a rough, general shape", sometimes an E or inverted L. — [Nielsen 2006](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content-discovered/)
  → Agent: the first two lines of an answer and the first words of each line get most of the attention; put the answer there.
- **[PRACTITIONER]** NN/g's 2017 revisit says the F-pattern is often misinterpreted: it appears on text without subheadings or bullets and is the least effective scanning pattern for the reader; first lines and first words on the left get more fixations. — [Pernice 2017](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/); [Text Scanning Patterns, 2019](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/)
  → Agent: the F-pattern is a symptom of unstructured text, not a layout to design for.
- **[PRACTITIONER]** Layer-cake pattern: with headings and spacing, readers fixate almost only on headings, then choose a section to read. NN/g describes five patterns (F, layer-cake, spotted, commitment, bypassing) that mix within one page view. — [NN/g report "How People Read on the Web: The Eyetracking Evidence"](https://www.iso.org/files/live/sites/isoorg/files/styleguide/resources/How_People_Read_on_the_Web.pdf)
  → Agent: headings in a long answer must carry the content by themselves, since they may be the only thing read.
- **[PRACTITIONER]** Method note from the same report: a robust heat map needs recordings from about 30 users per page, hence about 39 recruited. — [NN/g report](https://www.iso.org/files/live/sites/isoorg/files/styleguide/resources/How_People_Read_on_the_Web.pdf)
  → Agent: treat single published heat maps as illustrations, not data.
- **[PRACTITIONER]** "79 percent of our test users always scanned any new page; only 16 percent read word-by-word" (1997). — [Nielsen 1997](https://www.nngroup.com/articles/how-users-read-on-the-web/)
  → Agent: assume scanning as the default first pass.
- **[PRACTITIONER / CONTESTED as a number]** "Users read at most 28% of the words; 20% is more likely": this is Nielsen's calculation from a log study by Weinreich et al. of 25 users' browsers (data from 2005), not eye-tracking. He fitted time on page (about 25 s plus 4.4 s per 100 words), assumed 250 wpm, and derived the maximum share of words that could be read; the mean page had 593 words. Nielsen states "This wasn't an eyetracking study". — [Nielsen 2008](https://www.nngroup.com/articles/how-little-do-users-read/)
  → Agent: the usable part of the finding is the slope: each added 100 words bought only about 4.4 s of attention, so added text is mostly unread.
- **[PRACTITIONER]** In lists, users typically see about the first 2 words (about 11 characters) of each item when scanning. — [Nielsen 2009](https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning)
  → Agent: start each list item with its distinguishing words, not with shared boilerplate.
- **[PRACTITIONER]** Morkes & Nielsen 1997: against a promotional control, a concise version (half the words) scored 58% higher on "measured usability", a scannable version 47%, an objective-language version 27%, and all three combined 124%. A follow-up rewrite of technical white papers scored 159% higher. — [Morkes & Nielsen 1997](https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/); [Nielsen 1998](https://www.nngroup.com/articles/applying-writing-guidelines-web-pages)
  → Agent: cutting words and removing promotional tone each help on their own; neutral wording is a performance feature, not only a style choice.
- **[SOLID]** Delgado et al. 2018 meta-analysis (54 studies, 2000–2017, 171,055 participants): paper beats screen for comprehension, Hedges' g = −0.21 in both between- and within-participant designs. Moderators: time-limited reading g = −0.26 versus self-paced g = −0.09 (CI includes 0); informational text g = −0.27 versus narrative g = 0.01; the paper advantage grew over publication years. Scrolling: g = −0.25 with scrolling versus −0.13 without, difference not significant. — [Delgado, Vargas, Ackerman & Salmerón 2018, Educational Research Review 25:23–38](https://www.sciencedirect.com/science/article/pii/S1747938X18300101)
  → Agent: agent answers are expository text read on screen, often in a hurry, which is the worst cell; compensate with brevity and explicit structure.
- **[SOLID]** Clinton 2019 meta-analysis (33 studies, n = 2,799, random-assignment experiments 2008–2018): screens g = −0.25 on performance (95% CI −0.37 to −0.12); expository g = −0.32, narrative g = −0.04; no reliable difference in reading time (g = 0.08); calibration better on paper (g = 0.20, 11 studies), meaning more overconfidence on screen. — [Clinton 2019, J. Research in Reading 42(2)](https://onlinelibrary.wiley.com/doi/full/10.1111/1467-9817.12269)
  → Agent: the reader may believe they understood more than they did; put the one thing they must not get wrong where it cannot be skipped.
- **[MIXED]** The calibration effect does not always replicate: Delgado & Salmerón 2021 (140 undergraduates) found screen readers under time pressure comprehended less and did not reduce mind-wandering, but calibration did not differ by medium. — [Delgado & Salmerón 2021, Learning and Instruction](https://www.sciencedirect.com/science/article/pii/S0959475220306915)
  → Agent: time pressure on screen is the risk factor; an answer that looks short reduces the pressure to rush.
- **[MIXED]** Scrolling: a 2026 network meta-analysis reports paper clearly better when scrolling was needed (g 0.35–0.48) and no reliable difference without scrolling (g 0.03–0.12); one experiment with children found no harm from scrolling. — [Network meta-analysis, Education and Information Technologies 2026](https://link.springer.com/article/10.1007/s10639-025-13843-8); [Krenca et al. 2024](https://onlinelibrary.wiley.com/doi/full/10.1111/1467-9817.12468)
  → Agent: prefer an answer whose essential part fits on one screen without scrolling.
- **[MIXED]** A 2024 systematic review of children's reading finds most studies show no difference between media and calls the screen-inferiority evidence weak for that population. — [Hare et al. 2024](https://onlinelibrary.wiley.com/doi/full/10.1111/1467-9817.12461)
  → Agent: the screen deficit is small and conditional; it justifies care, not alarm.

### Inferences
- Reliability of NN/g: participant counts are given (232 in 2006; about 30 recordings per heat map) but tasks, sites, analysis and variance are not published in peer-reviewed form, there are no effect sizes or significance tests in the articles, and the "usability" percentages of 1997 are a composite score against a deliberately poor control. The direction of the findings agrees with Duggan & Payne's independent eye-tracking (more time on early paragraph text and top of page), which is the stronger basis for the same design rule.
- The "28%" number should not be quoted as "people read 28% of a page". It is an upper bound computed from dwell time on 2005 browsing logs of 25 people.
- Screen effects are small (g about 0.2). Structure effects (section 3) and skimming effects (section 1) are larger levers for an agent than the medium itself.

### Gaps
- Sample size and method of NN/g's 2020 "How People Read Online" replication were not retrieved.
- No independent peer-reviewed replication of the F-pattern with stated sample and analysis was retrieved in this pass; I cannot say whether one exists.
- No study found on reading behaviour in chat interfaces or terminal output specifically.

---

## 3. Text structure: headings, signals, summaries, lists, conclusion-first

### Takeaway
Signals that expose a text's structure (headings, overviews, summaries, topic sentences) reliably improve memory for the signalled content and for the text's organisation, and speed up search; they do not raise recall of everything. Lists help recall of the listed items but can cost recall of the surrounding text and hide relations between items, and the evidence on conclusion-first order is favourable for speed but mixed for learning.

### Cited Findings
- **[SOLID]** Lorch's review of signalling devices (titles, headings, previews, overviews, summaries, typographical cues, number signals, importance indicators): "Virtually all types of signals produce better memory for information they cue in a text, whereas memory for unsignaled information often is unaffected." — [Lorch 1989, Educational Psychology Review 1:209–234](https://link.springer.com/article/10.1007/BF01320135)
  → Agent: signal only what the reader should retain; a signal moves attention, it does not add capacity.
- **[SOLID]** Headings, overviews and summaries improved memory for topics and their organisation. For content recall, readers of signalled text recalled more topics but less about each topic. — [Lorch, Lorch & Inman 1993, J. Educational Psychology 85(2):281–290](https://psycnet.apa.org/record/1993-32214-001)
  → Agent: headings buy breadth at the expense of depth per topic; for an answer with one main point, do not split it into many headed sections.
- **[SOLID]** Headings helped recall of unfamiliar topics but not familiar ones; in summarisation, headings mattered most for topics discussed only briefly. — [Lorch & Lorch 1996, Contemporary Educational Psychology](https://www.sciencedirect.com/science/article/pii/S0361476X96900223)
  → Agent: headings matter most when the reader is new to the subject and when a point is short enough to be overlooked.
- **[SOLID]** Headings that convey hierarchical organisation led to more complete outlines; headings that convey sequence led to faster search, and sequential headings beat hierarchical ones for search time. — [Lorch, Lemarié & Grant 2011, Scientific Studies of Reading 15(3)](https://www.tandfonline.com/doi/abs/10.1080/10888431003747535)
  → Agent: number the steps when the reader will look things up or act in order; use nested headings when they must grasp the shape of a topic.
- **[SOLID]** Headings versus preview sentences carrying the same topic information: headings gave better memory for subtopics, no difference for facts; when the task was outlining, both beat no signals and did not differ. — [Lorch et al. 2013, Psicología Educativa](https://sciencedirect.com/science/article/pii/S1135755X13700113)
  → Agent: a one-sentence preview works when the reader is told to look for structure, but headings draw attention to topics without instruction.
- **[SOLID]** Seventeen experiments on headings with school pupils: headings (as statements or as questions, in the margin or embedded) aided recall, search and retrieval for 14–15-year-olds; for 11–12-year-olds they aided search and retrieval but not recall; position made no difference; question-form headings showed no reliable advantage for weaker readers. — [Hartley & Trueman 1985, Instructional Science 14:99–155](https://link.springer.com/article/10.1007/BF00052394)
  → Agent: the most robust benefit of headings is finding things again; the form of the heading matters less than having one that says what the section contains.
- **[SOLID]** Outlines before the text and headings in the text each raised recall, and the combination gave the highest recall; only outlines helped readers reorder statements (knowledge of organisation). — [Krug, George, Hannon & Glover 1989, Contemporary Educational Psychology](https://www.sciencedirect.com/science/article/pii/0361476X89900295)
  → Agent: for a long answer, a short opening that names the parts plus matching headings is better than either alone.
- **[SOLID]** Summaries read before a text increased free recall (194 sixth-form students, narrative texts), mainly for later parts of the text. — [McLaughlin Cook, Current Psychology](https://link.springer.com/article/10.1007/BF03186769)
  → Agent: an opening summary protects the content that comes late, which is the content skimmers drop.
- **[SOLID]** Meyer's structure strategy: 9 hours of training adults to use text structure raised total recall and recall of the most important information; training plus signalling was additive; signalling acted at encoding, not retrieval. — [Meyer & Poon 2001, J. Educational Psychology 93(1):141–159](https://pure.psu.edu/en/publications/effects-of-structure-strategy-training-and-signaling-on-recall-of)
  → Agent: name the structure of the answer in words (problem then fix, option A versus B, cause then effect) so the reader can file content as they read.
- **[SOLID, multimedia not plain text]** Meta-analysis of signalling in multimedia learning: d = 0.38 on learning outcomes (29 studies, 44 effect sizes, 2,726 participants), larger in higher-quality studies. — [Alpizar, Adesope & Wong 2020, ETR&D 68:2095–2119](https://link.springer.com/article/10.1007/s11423-020-09748-7)
  → Agent: expect a small-to-moderate gain from cueing; it is worth doing and will not rescue a badly ordered answer.
- **[MIXED]** Bullet lists versus the same items in a paragraph (five studies, health flyers, letters, recipes): lists improved recall of the listed items in three studies, less so when items were heterogeneous; in two studies lists reduced recall of the surrounding text; in two they improved the reader's evaluation of the text. — [Jansen 2014, Information Design Journal 21(2)](https://doi.org/10.1075/idj.21.2.06jan)
  → Agent: use a list for parallel, same-kind items; keep the reasoning and the caveat out of the shadow of a list, since text around a list is remembered less.
- **[MIXED]** Causal relations: after reading a text, studying a causal diagram or a list of the causal steps gave better recall of the causal sequence, better transfer and better answers on transitive cause–effect questions than rereading the text. A later replication with secondary pupils found a causal diagram alone beat text, text plus diagram, and text plus images for recalling causal steps, with half the study time. — [McCrudden, Schraw, Lehman & Poliquin 2007, Instructional Science](https://link.springer.com/article/10.1007/s11251-007-9036-3); [replication, CogSci proceedings](https://escholarship.org/content/qt5b46b5qz/qt5b46b5qz.pdf)
  → Agent: what helps causal understanding is making each link explicit and ordered; an ordered list of steps can do that, an unordered list of facts cannot.
- **[MIXED]** Bullet list versus "process narrative" for the same drug information (n = 1,309): the narrative was slightly more engaging (d = 0.12) and slightly better recalled (d = 0.11); no difference in comprehension with the text available; the narrative shifted the decision (d = 0.18) although it was not rated more persuasive. — [Freeman et al. 2024, Royal Society Open Science](https://royalsocietypublishing.org/doi/10.1098/rsos.231708)
  → Agent: for neutral decision support, a list is nearly as well remembered as a narrative and moves the decision less; choose narrative when the chain of events is the content.
- **[MIXED]** Inverted pyramid versus narrative news: one experiment found less reading time and better recall for inverted pyramid; another found readers were better informed by narrative structure but appreciated inverted pyramid more (appreciation r = 0.21). — [DeAngelo & Yegiyan 2019, Journalism & Mass Communication Quarterly](https://journals.sagepub.com/doi/10.1177/1077699018792272); [Kleemans, Schaap & Suijkerbuijk 2018, Journalism Studies](https://www.tandfonline.com/doi/full/10.1080/1461670X.2017.1324316)
  → Agent: conclusion-first is the safe default for speed and reader preference; when the reader must understand a mechanism, follow the conclusion with the explanation in causal order.
- **[PRACTITIONER]** Users in NN/g's 1997 studies said summaries and conclusion-first writing saved time (8 participants commenting). — [Morkes & Nielsen 1997](https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/)
  → Agent: preference evidence agrees with the performance evidence above.
- **[MIXED]** Structured abstracts (labelled sections): judged more informative and readable, sometimes easier to search, but about 35% longer on average in independently published samples, and search-speed advantages did not hold with real MEDLINE abstracts. — [Hartley 2004, J. Medical Library Association](https://pmc.ncbi.nlm.nih.gov/articles/PMC442180); [Hartley & Sydes 1997](https://onlinelibrary.wiley.com/doi/10.1111/1467-9817.00025)
  → Agent: fixed labelled slots help readers who see many answers of the same kind; watch the length cost.

### Inferences
- Direct answer to "do bullet lists harm understanding of relations or causality?": I found no experiment showing that bullets impair causal comprehension as such. The evidence found is indirect: lists lower recall of surrounding text (Jansen), narrative with temporal and causal links is slightly better recalled (Freeman et al.), and explicit ordered causal displays help (McCrudden et al.). The defensible rule is that an unordered list drops the connectives, so relations must be put back by ordering, numbering, or a sentence.
- The Lorch result (more topics, less per topic) is a boundary condition for heavy structure. Over-sectioning a short answer trades depth for a table of contents.
- Signals work at encoding and for search. That covers both uses an agent's answer has: first read, and return visit.

### Gaps
- No quantitative meta-analysis of headings or signalling in plain expository text was retrieved (the meta-analyses found concern multimedia). Effect sizes for Lorch's and Hartley's studies were not available in the abstracts.
- Hartley's book on designing instructional text and Meyer's original prose-structure work were not opened; only Meyer & Poon 2001 and Hartley's papers above.
- No controlled study of "bottom line up front" in business or technical memos was found; the evidence is from news writing and summaries.
- No experiment found on topic sentences in isolation; the support is Duggan & Payne's paragraph-initial reading (section 1) and the preview-sentence study above.

---

## 4. Advance organizers, pre-questions and summaries

### Takeaway
Advance organizers help, but the average effect is small (about 0.2 SD in the largest meta-analysis) and estimates range widely with the definition used. Pre-questions strongly improve memory for what they ask about (g about 0.5–0.7) and do nothing for the rest.

### Cited Findings
- **[MIXED]** Luiten, Ames & Ackerson 1980: 135 published and unpublished studies; mean effect size 0.21 on learning (110 effect sizes), i.e. the average organizer subject outperformed 58% of controls; retention effects rose with delay from 0.19 to 0.38 (50 effect sizes); college learners 0.26. Effect sizes were unweighted and not tested for significance. — [Luiten et al. 1980, AERJ 17(2):211–218](https://journals.sagepub.com/doi/10.3102/00028312017002211); [conference version with tables, ERIC ED171803](https://files.eric.ed.gov/fulltext/ED171803.pdf)
  → Agent: one or two framing sentences before a long explanation are cheap and likely to help a little; do not spend a paragraph on them.
- **[CONTESTED]** Other syntheses give very different magnitudes: Kozlow & White 1978 0.89; Stone 1983 0.66 (29 reports, 112 studies); Lott 1983 0.24; Marzano et al. 2000 0.48, as tabulated by Visible Learning. Stone notes that the high-effect studies did not match the predictions of Ausubel's model. — [Visible Learning MetaX table](https://www.visiblelearningmetax.com/influences/view/advance_organizers); [Stone 1983, J. Experimental Education](https://www.tandfonline.com/doi/abs/10.1080/00220973.1983.11011862)
  → Agent: treat the benefit as real but of uncertain size; the framing should earn its place by being useful as content.
- **[CONTESTED]** Barnes & Clawson 1975 reviewed 32 studies and questioned whether organizers facilitate learning; Mayer 1979 replied that they help under appropriate conditions and with appropriate outcome measures; Corkill 1992 reviewed 30 experiments with paragraph-form organizers and concluded they facilitate recall, while noting the continuing dispute over what counts as an organizer. — [Barnes & Clawson 1975, RER](https://journals.sagepub.com/doi/10.3102/00346543045004637); [Mayer 1979, RER](https://journals.sagepub.com/doi/10.3102/00346543049002371); [Corkill 1992, Educational Psychology Review](https://link.springer.com/article/10.1007/BF01322394)
  → Agent: an organizer is most defensible when the reader lacks a frame for the material; skip it when they asked a narrow question in a domain they know.
- **[MIXED]** In Luiten's data the benefit was larger for high-ability (0.23) than low-ability learners (0.13) and for spoken than written organizers, per a secondary reading of the ERIC version. — [Learning Design Alliance wiki entry summarising ED171803](https://github.com/Learning-Design-Alliance/learning-wiki/blob/main/claims/advance-organizers-improve-learning.md)
  → Agent: do not assume an overview rescues a novice; novices also need simpler body text.
- **[SOLID]** Pre-questions: a preregistered meta-analysis found a specific effect g = 0.54 (k = 97, 95% CI 0.42–0.66) on the pre-questioned material and a general effect g = 0.04 (k = 91) on other material. A 2025 multilevel meta-analysis found g = 0.66 specific and g = 0.01 general, with larger specific effects when feedback followed. — [St. Hilaire, Chan & Ahn 2023, Psychonomic Bulletin & Review](https://link.springer.com/article/10.3758/s13423-023-02353-8); [The Effect of Prequestions on Learning, Educational Psychology Review 2025](https://link.springer.com/article/10.1007/s10648-025-10075-7)
  → Agent: opening with the question being answered focuses the reader on exactly that and on nothing else; restate the user's question only when the answer addresses a narrower or different one.
- **[SOLID]** Adjunct questions review: strong effect on repeated test items, weaker on related items; factual pre-questions reduced performance on unrelated items. — [Hamaker 1986, RER 56(2):212–242](https://journals.sagepub.com/doi/10.3102/00346543056002212)
  → Agent: a leading question narrows attention; do not use one above content where several independent points all matter.
- **[MIXED]** One video study found pre-questions also helped non-questioned content, which the authors link to the difficulty of selective processing in video. — [Carpenter & Toftness 2017, JARMAC 6(1):104–109](https://www.sciencedirect.com/science/article/abs/pii/S2211368116301103)
  → Agent: the narrowing effect is specific to text that can be skipped through, which is what an agent writes.
- **[SOLID]** Summaries placed before a text raise recall (see section 3: Krug et al. 1989; McLaughlin Cook). — [Krug et al. 1989](https://www.sciencedirect.com/science/article/pii/0361476X89900295)
  → Agent: an opening summary doubles as the advance organizer, so one device serves both the skimmer and the full reader.

### Inferences
- Ausubel's original construct (abstract, general framing material) is the weakly supported version. What is well supported is more concrete: an outline or summary of the actual content, and signals to its structure. For an agent, "overview first" should mean "the answer in brief", not "background first".
- Pre-question results show that framing directs attention selectively and at a cost to the rest. That is a benefit when the answer has one point and a risk when it has several.

### Gaps
- Ausubel 1960 was not opened; it is cited through the meta-analyses.
- Hattie's own aggregate effect size for advance organizers was not confirmed from a primary Hattie source; only the component meta-analyses in the table above.
- Hartley & Trueman 1982 on summary position (before versus after the text) was identified in Lorch's reference list but not retrieved, so I cannot report whether position mattered.
- No modern, bias-corrected meta-analysis of advance organizers was found.

---

## 5. Progressive disclosure, Shneiderman's mantra, information scent

### Takeaway
"Overview first, zoom and filter, then details-on-demand" is a design heuristic drawn from Shneiderman's experience, not an empirically validated law; its own literature says so and documents cases where it fails. Evidence for collapsing content is task-specific and positive mainly for small screens and lookup tasks, and it depends on labels that predict what is hidden (information scent).

### Cited Findings
- **[CONTESTED as a law]** Shneiderman 1996 presents the mantra as "a useful starting point" and "only a starting point", within a taxonomy of seven tasks (overview, zoom, filter, details-on-demand, relate, history, extract). It is offered as a summary of design guidelines, with no experiment. — [Shneiderman 1996, "The Eyes Have It", IEEE Symposium on Visual Languages](https://hci.stanford.edu/courses/cs448b/papers/shneiderman96eyes.pdf)
  → Agent: use it as a default layout for answers, with the judgment that a default implies.
- **[CONTESTED]** Craft & Cairns reviewed the literature citing the mantra and concluded "the results indicate a need for empirical validation of the Mantra". A later review states that it "lacks a rigorous scientific validation" yet has become a quasi-standard, and that it rests on personal experience. — [Craft & Cairns 2005, Information Visualisation (IV'05)](https://www.computer.org/csdl/proceedings-article/iv/2005/23970110/12OmNzV70ku); [review and extension of the VISM, 2016](https://www.iiis.org/CDs2016/CD2016Spring/papers/ZA490ND.pdf)
  → Agent: do not cite the mantra as proof that overview-first is better; cite the reading evidence in sections 1 and 3.
- **[CONTESTED]** Alternative for users with a specific need: van Ham & Perer argue that an overview is often "not relevant or practical" when users have semi-specific information needs, and propose "search, show context, expand on demand": start from the item of interest, show its relevant context, expand on request. The 2016 review reports the related criticism that overview-first slows users who already have a specific task. — [van Ham & Perer 2009, IEEE InfoVis](https://perer.org/papers/adamPerer-DOIGraphs-InfoVis2009.pdf); [VISM review 2016](https://www.iiis.org/CDs2016/CD2016Spring/papers/ZA490ND.pdf)
  → Agent: when the user asked a specific question, lead with the specific answer and its immediate context, not with a survey of the whole topic.
- **[MIXED]** Expand/contract versus fully expanded table of contents (1,296 items, 41 novices, nine timed retrieval tasks): expand/contract and multi-pane interfaces were significantly faster than the fully expanded stable view for many tasks. — [Chimera & Shneiderman, University of Maryland report (published in ACM TOIS 1994)](https://api.drum.lib.umd.edu/server/api/core/bitstreams/80caa993-a484-4b4a-906c-44a1a2639795/content)
  → Agent: collapsing pays off when the full content is large relative to what one lookup needs.
- **[MIXED]** "Accordion summarization" on handheld devices: page shown as short summaries that expand; 57% improvement in browsing speed and 75% reduction in input effort against a conventional small-screen browser; a follow-up found keyword plus single-sentence summaries cut task time by up to 83% against other methods, and that showing only the first line of each block was often ineffective. Authors note the approach "adds the most value for large pages" and well organised content. — [Buyukkokten, Garcia-Molina & Paepcke, Power Browser](http://infolab.stanford.edu/~orkut/papers/pb3.pdf); [Seeing the Whole in Parts, WWW10 2001](https://ra.ethz.ch/cdstore/www10/papers/pdf/p594.pdf)
  → Agent: a collapsed section needs a real summary line that states its content; a truncated first line is not a summary.
- **[PRACTITIONER]** NN/g on accordions: they shorten pages and reduce scrolling but raise interaction cost because the user must decide from the headings; "longer pages can benefit users". — [Loranger 2014, NN/g](https://www.nngroup.com/articles/accordions-complex-content/)
  → Agent: do not hide content most readers need; collapsing is for material most readers will skip.
- **[SOLID as theory, small samples]** Information foraging theory: people adapt strategies to maximise the rate of gaining valuable information; "information scent" is the imperfect perception of the value and cost of a source from proximal cues such as links, citations or labels. The model evaluation used 8 participants. — [Pirolli & Card 1999, Psychological Review 106(4):643–675](https://psycnet.apa.org/fulltext/1999-11924-001.html)
  → Agent: every heading, link label and "details" marker is a cue the reader uses to decide whether opening it is worth the cost; write it to predict the content.
- **[SOLID]** Scent moderates whether a richer display helps: with strong scent a hyperbolic tree browser was faster than a conventional one, with weak scent it was slower; crowding degraded search when scent was low. — [Pirolli, Card & Van Der Wege 2003, ACM TOCHI 10(1)](https://dl.acm.org/doi/10.1145/606658.606660)
  → Agent: dense overviews help only when labels are informative; vague labels ("More details", "Notes") make a structured answer slower than plain text.
- **[MIXED]** Duggan & Payne's hierarchical-layout experiments: the benefit of skimming depended on the links between pages and the ease of navigation (section 1). — [Duggan & Payne 2009](https://psycnet.apa.org/record/2009-14440-004)
  → Agent: details on demand only work if getting to the detail is one obvious step.

### Inferences
- Level of evidence for "overview first, details on demand" as applied to text answers: no direct controlled test found. The support is convergent and indirect: skimmers keep main ideas and read beginnings (section 1), opening summaries and outlines raise recall (sections 3 and 4), and foraging theory explains why readers leave when value per line drops.
- Two boundary conditions are documented: (a) a reader with a specific question is slowed by an overview of everything (van Ham & Perer); (b) hidden content has a decision cost and is only found if its label carries scent (NN/g, Pirolli et al.).
- For an agent, the first lines are the overview, and they should be the specific answer. "Details on demand" can be lower sections with predictive headings, a linked file, or an offer the user can take up.

### Gaps
- No controlled experiment found comparing collapsed versus fully visible content on comprehension, or measuring how often readers miss collapsed content, on modern desktop or chat interfaces. The quantitative studies found are from 1994–2001 and concern navigation and small screens.
- "Progressive disclosure" as a named principle: I found no meta-analysis or systematic review. Its level of evidence is design practice.
- Pirolli & Card's empirical base in the 1999 paper is small (8 participants); larger later validations of scent models were not retrieved.

---

## 6. Interruption, resumption, and cues

### Takeaway
After an interruption people need extra time to resume (a resumption lag roughly double a normal step in laboratory tasks) and make more place-keeping errors even after interruptions of 3 to 4 seconds. Explicit cues that point to where they were, and a moment to prepare before leaving, reduce the cost; subtle cues do not.

### Cited Findings
- **[SOLID]** Memory-for-goals theory: a suspended goal's activation decays during the interruption; resuming requires reactivating it, and retrieval cues supply the needed activation. — [Altmann & Trafton 2002, described in Trafton, Altmann & Brock 2005](https://interruptions.net/literature/Trafton-HFES05.pdf); [review in Memory & Cognition 2023](https://link.springer.com/article/10.3758/s13421-023-01458-8)
  → Agent: assume the reader returning to an answer has lost their place and their intention; the answer must let them rebuild both from the page.
- **[SOLID]** Resumption lag in a complex task was 3.8 s versus 1.9 s between uninterrupted actions; cues available just before the interruption reduced the lag afterwards. — [Altmann & Trafton 2004, CogSci proceedings](https://escholarship.org/content/qt18b4r661/qt18b4r661.pdf)
  → Agent: end a long-running turn with a state line (what is done, what is next) so that it is the last thing seen before the user leaves and the first thing found on return.
- **[SOLID]** An 8-second warning before an interruption let participants prepare (encode the goal to resume, rehearse the state) and they resumed faster than those interrupted immediately; the unwarned group improved with practice. — [Trafton, Altmann, Brock & Mintz 2003, Int. J. Human-Computer Studies 58(5)](https://www.sciencedirect.com/science/article/pii/S1071581903000235)
  → Agent: when the agent is about to work for a long time, say what it will do and what the user will need to decide on return, before starting.
- **[SOLID]** Blatant versus subtle cues: a red arrow pointing to the last action led to faster resumption than a cursor left in place or no cue; the subtle cue was no better than none. — [Trafton, Altmann & Brock 2005, HFES proceedings](https://interruptions.net/literature/Trafton-HFES05.pdf)
  → Agent: mark the action required from the user plainly and in a fixed place; do not rely on it being implied by the last paragraph.
- **[SOLID]** Momentary interruptions: interruptions averaging 4.4 s tripled sequence errors on the next step (5.8% versus 1.8%); 2.8 s doubled them (4.3% versus 2.0%). Non-sequence errors were unaffected. — [Altmann, Trafton & Hambrick 2014, J. Exp. Psychol.: General 143(1):215–226](https://pubmed.ncbi.nlm.nih.gov/23294345); [full text](https://interruptions.net/literature/Altmann-JExpPsycholGen14.pdf)
  → Agent: number multi-step instructions and make each step self-identifying, since losing one's place is the specific failure.
- **[MIXED]** Mark, Gudith & Klocke 2008 (email task, 48 participants per the reported degrees of freedom): interrupted participants finished faster (about 20.3–20.6 min versus 22.8 min baseline) with no difference in errors, wrote somewhat less, and reported more stress, frustration, time pressure and effort after about 20 minutes. Whether the interruption matched the task context made no difference. — [Mark, Gudith & Klocke 2008, CHI '08](https://dl.acm.org/doi/pdf/10.1145/1357054.1357072)
  → Agent: each time the agent demands attention it adds strain even when the work still gets done; batch questions and updates.
- **[SOLID as observation, often misquoted]** Field observation: 81.9% of interrupted work was resumed the same day, on average after 23 min 15 s, with about two other tasks in between; a changed desktop or desk made reorientation harder. This is the time until work was taken up again, not a time needed to refocus. — [Gloria Mark interview, Gallup Business Journal 2006](https://news.gallup.com/businessjournal/23146/too-many-interruptions-work.aspx); [Mark, González & Harris 2005, CHI '05](https://interruptions.net/literature/Mark-CHI05-p321-mark.pdf)
  → Agent: plan for the user to return after tens of minutes and two other tasks; the answer must stand without the conversation that preceded it.
- **[MIXED]** Programmers: in a laboratory study, automated resumption cues (a summary of activity or a chronological timeline of code snippets) gave about twice the task success rate of notes alone; resumption lags did not differ significantly (20–23 s); developers preferred the chronological snippet view. A survey of 371 programmers found heavy reliance on notes. — [Parnin & DeLine 2010, CHI '10](https://dl.acm.org/doi/pdf/10.1145/1753326.1753342)
  → Agent: after a long task, give a concrete trail (files changed, commands run, in order) and not only a prose summary; it helps completion more than speed.
- **[MIXED, pilot studies]** Reading interruptions: short summaries shown after an interruption improved comprehension and response time; readers preferred a review of what they had read, but a preview of what comes next helped comprehension more consistently; 79.3% preferred some summary to none. — [Mitigating the Effects of Reading Interruptions by Providing Reviews and Previews, 2021](https://arxiv.org/html/2104.06603v1)
  → Agent: on return, lead with what happens next and what is needed from the user, then what was done.

### Inferences
- The "23 minutes to refocus" figure in popular writing is a misreading. The measured quantity is the average delay before returning to the interrupted work, in a field observation.
- Mark 2008's "faster under interruption" is not good news for agents that ping the user: the cost appears as stress and shorter output, and the study lasted about 20 minutes.
- Laboratory resumption effects are measured in seconds on procedural tasks. Extending them to "a user returns to a long answer after 20 minutes" is an extrapolation from theory; the direction (decay, need for cues) is well supported, the magnitude is unknown.

### Gaps
- Altmann & Trafton 2002 (Cognitive Science) was not opened directly; it is described through the authors' later papers.
- No study found on resuming the reading of an AI agent's output specifically, or on which summary format best supports returning to a long agent session.
- Sample sizes for Altmann & Trafton 2004 and Trafton et al. 2005 were not extracted.

---

## 7. Decision support: recommendation first, choice overload, Hick's law

### Takeaway
More options do not harm choice on average (meta-analytic mean near zero), but they do when options are complex, the task is hard, the chooser has no clear preference, or they want to minimise effort, which describes a user asking an agent to decide something technical. A pre-selected option has a sizeable average effect on what people choose (d about 0.68), strongest when it reads as an endorsement and under time pressure; Hick's law is a poor basis for "fewer options" rules.

### Cited Findings
- **[CONTESTED]** Iyengar & Lepper 2000 jam study as coded in a later meta-analysis: 6 versus 24 jams, N = 249, effect on choice deferral d = 0.82; essay and chocolate studies d = 0.30 to 1.18 with small samples (67 to 193). — [Table 1 in Chernev, Böckenholt & Goodman 2015](https://myscp.onlinelibrary.wiley.com/doi/full/10.1016/j.jcps.2014.08.002)
  → Agent: do not use the jam study alone to justify limiting options; it is the high end of a wide distribution.
- **[SOLID]** Scheibehenne, Greifeneder & Todd 2010: meta-analysis of 63 conditions from 50 published and unpublished experiments (N = 5,036) found "a mean effect size of virtually zero but considerable variance between studies". — [Scheibehenne et al. 2010, J. Consumer Research 37(3):409–425](https://academic.oup.com/jcr/article/37/3/409/1827647)
  → Agent: the number of options is not the problem in itself; what matters is the conditions below.
- **[SOLID]** Chernev, Böckenholt & Goodman 2015: 99 observations, 53 studies, N = 7,202. Four moderators each reliably increase overload: choice-set complexity (estimate 0.55), decision-task difficulty (0.37), preference uncertainty (0.32), and an effort-minimising decision goal (0.56). With moderators modelled, the overall effect of assortment size is significant. Satisfaction, regret, deferral and switching are interchangeable measures. — [Chernev et al. 2015, J. Consumer Psychology 25(2):333–358](https://myscp.onlinelibrary.wiley.com/doi/full/10.1016/j.jcps.2014.08.002)
  → Agent: when options are hard to compare and the user has no prior preference, present few options, make them comparable on the same attributes, and say which one you would pick.
- **[CONTESTED]** The meta-analyses disagree on the main effect: Scheibehenne et al. and Simonsohn et al. report no reliable overall effect, Chernev et al. and McShane & Böckenholt report one once moderators are included; a 2023 paper describes the empirical picture as fragmented. — [Reconciling the paradoxical findings of choice overload, MIS Quarterly (NSF public access copy)](https://par.nsf.gov/servlets/purl/10481276)
  → Agent: state the rule conditionally (overload under complexity and uncertainty), not as "people cannot handle more than N options".
- **[MIXED]** Field experiment on a retail platform with 1.6 million consumers: purchase likelihood first rose then fell as the number of recommended products increased. — [The Choice Overload Effect in Online Recommender Systems, M&SOM 2024](https://pubsonline.informs.org/doi/10.1287/msom.2022.0659)
  → Agent: there is an interior optimum; one option can be too few, a long list too many. The abstract does not give the optimum, and it would not transfer to technical decisions.
- **[SOLID]** Defaults: meta-analysis of 58 studies (pooled n = 73,675) finds opt-out defaults raise uptake of the pre-selected option, d = 0.68 (95% CI 0.53–0.83), about 27 percentage points in binary-outcome studies. Effects are larger when the default is perceived as an endorsement by the choice architect or as the status quo; several studies show null effects and two show negative effects. — [Jachimowicz, Duncan, Weber & Johnson 2019, Behavioural Public Policy](https://business.columbia.edu/sites/default/files-efs/citation_file_upload/when-and-why-defaults-influence-decisions-a-meta-analysis-of-default-effects.pdf)
  → Agent: a stated recommendation will be followed often, so it carries responsibility: give the reason and what would change the recommendation, so the user can disagree on substance.
- **[MIXED]** Heterogeneity in that meta-analysis is very high (I² = 98%, effects from about −0.5 to 2), and later experiments find the default advantage large under short decision time (86% versus 32% at 2 seconds) and marginal with more time (74% versus 57%). — [The limits of defaults: the influence of decision time on default effects](https://pmc.ncbi.nlm.nih.gov/articles/PMC12478545)
  → Agent: a hurried user leans hardest on the recommendation; when the decision is costly or irreversible, slow them down by stating the consequence next to the recommendation.
- **[SOLID in the laboratory]** Hick's law: choice reaction time rises with the logarithm of the number of stimulus–response alternatives. The 2018 review lists its limits: stimulus–response compatibility, practice, very large set sizes, sequential dependencies. — [Proctor & Schneider 2018, Quarterly J. Experimental Psychology 71(6):1281–1299](https://journals.sagepub.com/doi/full/10.1080/17470218.2017.1322622)
  → Agent: Hick's law concerns reaction time among practised alternatives, in fractions of a second; it says nothing about deliberating between design options.
- **[CONTESTED in HCI]** A CHI 2020 analysis argues that Hick's law "speaks against, not for, the popular principle that 'less is better'" (logarithmic growth means one long menu beats several short ones), that the stimulus–response paradigm is rarely relevant to HCI tasks, and that visual search and decision making should be analysed directly. — [Liu, Gori, Rioul, Beaudouin-Lafon & Guiard 2020, CHI '20](https://dl.acm.org/doi/10.1145/3313831.3376878)
  → Agent: do not cite Hick's law to justify offering fewer options; cite the choice-overload moderators.

### Inferences
- "Recommendation first" has no direct experimental test that I found. The case for it is assembled from three results: defaults read as endorsements shift choices (Jachimowicz), overload arises under preference uncertainty and effort-minimising goals (Chernev), and skimmers retain what comes first (section 1).
- The same evidence is the argument for caution. A recommendation from an agent is an endorsement default; its influence is strongest on the hurried and the uncertain, who are least able to check it.
- A practical form consistent with the evidence: recommendation and its one-line reason first; two or three alternatives described on the same attributes; the condition under which each alternative would be better.

### Gaps
- Iyengar & Lepper's original purchase percentages were not retrieved from the primary paper; only the effect sizes coded by Chernev et al.
- Chernev et al.'s moderator estimates are regression coefficients on Cohen's d as shown in their Table 2; I did not verify their exact interpretation in the full text.
- No experiment found comparing "recommendation first" against "options first" presentations for expert or technical decisions.
- No evidence retrieved on the optimal number of options to present in advice settings.

---

## Cross-cutting synthesis for the report writer

### Takeaway
The strongest, best-replicated basis for agent answer design is the combination of a fixed reading rate (about 240 wpm, not trainable), predictable skimming (beginnings and signals are read, inferences are lost), and the signalling literature (signals help what they mark, at the expense of the rest). "Overview first, details on demand" is consistent with all three but is itself a heuristic.

### Cited Findings
- Ranking of evidence strength used above: meta-analyses with thousands of participants for reading rate, screen versus paper, pre-questions, defaults and choice overload — [Brysbaert 2019](https://www.sciencedirect.com/science/article/pii/S0749596X19300786); [Delgado et al. 2018](https://www.sciencedirect.com/science/article/pii/S1747938X18300101); [St. Hilaire et al. 2023](https://link.springer.com/article/10.3758/s13423-023-02353-8); [Jachimowicz et al. 2019](https://business.columbia.edu/sites/default/files-efs/citation_file_upload/when-and-why-defaults-influence-decisions-a-meta-analysis-of-default-effects.pdf); [Chernev et al. 2015](https://myscp.onlinelibrary.wiley.com/doi/full/10.1016/j.jcps.2014.08.002)
- Replicated experiments without pooled effect sizes for skimming, headings and interruption — [Duggan & Payne 2009](https://psycnet.apa.org/record/2009-14440-004); [Lorch 1989](https://link.springer.com/article/10.1007/BF01320135); [Altmann, Trafton & Hambrick 2014](https://pubmed.ncbi.nlm.nih.gov/23294345)
- Heuristic or practitioner level for the mantra, progressive disclosure, F-pattern and the "28%" figure — [Craft & Cairns 2005](https://www.computer.org/csdl/proceedings-article/iv/2005/23970110/12OmNzV70ku); [Nielsen 2008](https://www.nngroup.com/articles/how-little-do-users-read/)

### Inferences
- Six rules that each rest on at least one solid finding above:
  1. State the answer in the first one or two lines (skimming position effects; summaries before text).
  2. Keep the essential part within one screen and a known reading budget (238 wpm; scrolling and time-pressure moderators).
  3. Make every paragraph open with its point (satisficing; paragraph-initial reading).
  4. Use headings and emphasis only for what must be retained or found again; over-signalling trades depth for breadth (Lorch).
  5. Use ordered or numbered steps for sequences and causal chains; keep reasons and caveats in sentences next to the claim, not around a list (Jansen; McCrudden; Altmann 2014).
  6. End long work with a plain state line: what was done, what is next, what the user must decide (memory for goals; blatant cues).
- Three claims a report should not make on this evidence: that people read 20–28% of a page (calculation, 25 users, 2005); that it takes 23 minutes to refocus (misquoted field average of time before returning); that Hick's law or the jam study proves fewer options are better.

### Gaps
- Almost none of this literature studied conversational AI output. All design implications are transfers from textbooks, web pages, news, laboratory tasks and consumer choice.
- Most reading and signalling experiments used students and measured recall, not decision quality or time to act, which are what matter for an agent's user.
