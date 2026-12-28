# Tracing the consequences of a decision, two steps deep

What is measured about foreseeing the indirect effects of a decision, by people and by language models, and what we
decided from it for the `dominoes` draft. Searched on 2026-12-26, from abstracts, excerpts and result tables, not from
the full papers; the excerpts are in `notes/sources.md`.

The idea comes from a popular book (Peter Hollins, *Mental Models*, "Visualize all the dominoes"), which is not
evidence. **No study found tests a "trace the consequences" procedure on an AI agent that challenges a design decision,
against what really happened afterwards.** Everything below is a transposition, and our own trial
(`workshop/dominoes/eval/`, to come) is the only direct measure we will have.

## What we decided

| Decision in the draft | What it leans on | How solid |
|---|---|---|
| Two dominoes, never a third | Accuracy falls as a causal chain gets longer [14] [15]; a detailed chain looks more probable than its parts [8] | solid for the direction; the number two is our choice |
| Every domino is `read` or `assumed` | On consequence questions models lean on their priors, not on the context given [13]; they judge well what the code shows and badly what it does not [18]; asking for evidence first cuts agreement with a misleading prompt [20] | each one study |
| At least two options, and a chain counts only when it separates them | Explaining one outcome raises confidence in it; explaining a second one removes the effect [7] [9] | solid in the lab, on people |
| Few chains reported, the rest counted and dropped | Asking for many counter-reasons backfires; two or three is the advised limit [10] | solid in the lab, on people, and by a mechanism a model may not share |
| "No chain separates the options" is an answer | Our choice. A premortem always finds reasons [21], and no study found checks them against a plan that was sound | our choice |
| Look at who runs it and at later choices, not only at code | People list about a third of what a change touches [1]; models are weak on decisions that depend on deployment or organisation [18] | one industrial case; one study |
| Measured by replaying past decisions with a known aftermath | Nothing found measures it | our choice |

## The need: indirect effects are underestimated

| Finding | Measure | Strength | Source |
|---|---|---|---|
| Experienced developers predict a third of the classes a requirement will change | 30 predicted, 94 changed, of 136; every predicted class did change; per requirement, 1 to 7 times more than predicted | one industrial project, two releases, 1998 | [1] |
| They do not know it | "unaware of their own positive and negative capabilities in predicting change" | same study | [1] |
| The prediction gets worse as the level of detail rises | reported, no figure in the abstract | same project | [2] |
| In a simulated system, people ignore delays and side effects of their own decisions | with strong delays and feedback, most do worse than a rule that does nothing | solid, replicated in the lab | [5] [6] |

What is predicted is right, what is missed is large: the failure is one of recall, not of precision. That is the gap the
skill aims at.

## What helps people

| Finding | Measure | Strength | Source |
|---|---|---|---|
| Being told an outcome is certain yields more reasons for it than being told it may happen | about +30%, as cited by later authors; the time frame (past or future) changed little | one study, 1989; the figure is second-hand | [4] [3] |
| A premortem lowers confidence in a plan more than a critique or a list of pros and cons | change in confidence: premortem -25, pros and cons -14, cons -12, critique and baseline about 0 | one experiment, about 180 people | [3] |
| Premortem teams find better risks, and more of the rare ones, than brainstorming teams | reported, no figure in the abstract | one study | [11] |
| In the field, teams that ran a premortem made fewer errors, in the same time | 52 cadets, six exercises | a master's thesis | [12] |
| Alone, the premortem does not lower confidence; the group does | individual premortem: least change in confidence | same thesis | [12] |
| Against a worst-case method, the count of reasons is sometimes equal, sometimes higher | no difference with 72 people; more reasons with 82 | same thesis | [12] |
| Teams find the risks and then do not change the plan | 17.8 reasons per team on average; "surprisingly few teams revised their plans" | ten teams, one year | [21] |
| Considering the opposite, or any second outcome, corrects the bias better than "be unbiased" | police officers: 51.6% of the expected hypotheses against 30.0%, d = 0.7 | solid in the lab; mixed on beliefs | [9] [22] [23] |

## What can go wrong

| Finding | Measure | Strength | Source |
|---|---|---|---|
| Imagining or explaining a scenario raises confidence that it is true | a review of many experiments | solid | [7] |
| A detailed chain of linked events is judged more probable than a part of it | the conjunction fallacy; "the illusory insight that they often provide" | solid | [8] |
| Asking for many counter-reasons backfires | 10 thoughts raise the bias, 2 do not | solid in the lab | [10] |

A chain of consequences is a scenario. Written well, it convinces its reader, and probably its writer, more than it
should: this is the risk the two-domino limit and the `assumed` mark are there for.

## Language models

| Finding | Measure | Strength | Source |
|---|---|---|---|
| Accuracy drops from finding a cause to predicting what an action changes, and again to "what if" | -15.8% and -26.3% | one benchmark, 2026 | [13] |
| On those harder questions models use the context less and their priors more | masking the context barely moves the score | same study | [13] |
| Long causal chains are answered worse than short ones | chains of more than four links against four or fewer | one benchmark, 2026 | [14] |
| Open "what if" questions over a long horizon are far from solved | best of six models: 64.6%; "fluent counterfactual narratives often mask fragile causal processes" | one benchmark, 220 questions, 2026 | [15] |
| Making the model project consequences forward helps it see a harm that is not obvious | more than +20% on 100 indirect-harm scenarios, against chain-of-thought | one study, on safety, not on design | [16] |
| On architecture decisions, models give most of the experts' arguments and many more | recall 0.63 to 0.72, precision 0.27 to 0.28; of the extra arguments 64 to 69% judged helpful, 1.6 to 3.2% misleading | 100 problems, models of 2023 and 2024 | [17] |
| Models check a decision well when the code shows it, badly when it depends on deployment or organisation | 980 decision records, 109 repositories | one study, 2026 | [18] |
| Reasoning scaffolds copied from human architects did not improve agreement with recorded decisions; the information given did | role prompts, quality scenarios, debate: no consistent gain | one dissertation, 2026 | [19] |
| A model follows the framing of the prompt, and asking for evidence first reduces it | decisions flipped: up to 72%, down to 12% | one preprint, on code smells | [20] |
| Reasoning before answering raises a model's confidence, more when it is wrong | seven models, 57 subjects | one study; another finds reasoning models better calibrated in 33 of 36 settings | [24] [25] |

## What argues against the skill

- **The scaffold may add nothing.** [19] found that methods borrowed from human architects did not help a model, and
  our own synthesis on skills (`../rules-and-skills/README.md`) reports 92 skills of 98 without effect, the few that
  help being those that "supply a procedure the agent would skip". The skill is worth keeping only if a model, left
  alone, skips the second step.
- **The baseline may already be good.** In [17], with no method at all, models already give two thirds of the experts'
  arguments. The trial must compare against a plain "challenge this", not against nothing.
- **The human findings may not carry over.** The premortem works on confidence and in groups [3] [12]; a model has
  neither in the same sense. The backfire of [10] comes from the felt difficulty of finding reasons, which a model may
  not have.
- **Finding a risk is not acting on it.** [21]: the teams saw the risks and kept the plan.

## Sources

1. Lindvall & Sandahl, "How well do experienced software developers predict software change?", Journal of Systems and
   Software, 1998. https://doi.org/10.1016/S0164-1212(98)10019-5
2. Lindvall, "Monitoring and measuring the change-prediction process at different granularity levels", Software
   Process: Improvement and Practice, 1998.
3. Veinott, Klein & Wiggins, "Evaluating the Effectiveness of the PreMortem Technique on Plan Confidence", ISCRAM 2010.
   https://idl.iscram.org/files/veinott/2010/1049_Veinott_etal2010.pdf
4. Mitchell, Russo & Pennington, "Back to the future: Temporal perspective in the explanation of events", Journal of
   Behavioral Decision Making, 1989. https://onlinelibrary.wiley.com/doi/10.1002/bdm.3960020103
5. Sterman, "Modeling Managerial Behavior: Misperceptions of Feedback in a Dynamic Decision Making Experiment",
   Management Science, 1989. https://pubsonline.informs.org/doi/10.1287/mnsc.35.3.321
6. Diehl & Sterman, "Effects of Feedback Complexity on Dynamic Decision Making", Organizational Behavior and Human
   Decision Processes, 1995. https://www.sciencedirect.com/science/article/abs/pii/S0749597885710436
7. Koehler, "Explanation, imagination, and confidence in judgment", Psychological Bulletin, 1991.
   https://pubmed.ncbi.nlm.nih.gov/1758920
8. Tversky & Kahneman, "Extensional versus intuitive reasoning: The conjunction fallacy in probability judgment",
   Psychological Review, 1983. https://doi.apa.org/doi/10.1037/0033-295X.90.4.293
9. Hirt & Markman, "Multiple explanation: A consider-an-alternative strategy for debiasing judgments", 1995.
   https://psycnet.apa.org/record/1996-13589-001
10. Sanna, Schwarz & Stocker, "When debiasing backfires", 2002. https://pubmed.ncbi.nlm.nih.gov/12018501 ; the limit of
    two or three is from Roese & Vohs, "Hindsight Bias", Perspectives on Psychological Science, 2012.
11. "How to catch a black swan: Measuring the benefits of the premortem technique for risk identification", Journal of
    Enterprise Transformation, 2016. https://www.tandfonline.com/doi/abs/10.1080/19488289.2016.1240118
12. Peabody, "Improving Planning: Quantitative Evaluation of the Premortem Technique", master's thesis, Michigan
    Technological University, 2017. https://digitalcommons.mtu.edu/etdr/374
13. "METER: Evaluating Multi-Level Contextual Causal Reasoning in Large Language Models", ACL 2026.
    https://aclanthology.org/2026.acl-long.1668.pdf
14. "MDC-Bench: A Multidisciplinary Causal Benchmark Based on Causal Structures", Findings of ACL 2026.
    https://aclanthology.org/2026.findings-acl.1409.pdf
15. "Evaluating the Breakdown of Counterfactual Reasoning in LLMs" (WhatIfBench), Findings of EMNLP 2026.
    https://aclanthology.org/2026.findings-emnlp.807.pdf
16. "Beyond Reactive Safety: Risk-Aware LLM Alignment via Long-Horizon Simulation", Findings of ACL 2025.
    https://aclanthology.org/2025.findings-acl.332.pdf
17. "Using LLMs in Generating Design Rationale for Software Architecture Decisions", ACM TOSEM, 2026.
    https://dl.acm.org/doi/full/10.1145/3785010
18. "Evaluating Large Language Models for Detecting Architectural Decision Violations", ICSA 2026.
    https://www.computer.org/csdl/proceedings-article/icsa/2026/574000a001/2inK8loOHRK
19. "Multi-Agent Debate for Architectural Decisions: Evaluating LLM Alignment with ADRs", dissertation, UFBA, 2026.
    https://repositorio.ufba.br/bitstream/ri/45252/1/dissertacao_gabriel.pdf
20. "Mitigating LLM Sycophancy in Code Smell Detection Using Evidence-Guided Reasoning Prompts", preprint, 2026.
    https://arxiv.org/html/2607.10411
21. Roose, Lehman & Veinott, "Premortems in Game Development Teams: Impact and Potential", 2023.
    https://journals.sagepub.com/doi/10.1177/21695067231193680
22. Lord, Lepper & Preston, "Considering the opposite: A corrective strategy for social judgment", 1984.
    https://psycnet.apa.org/record/1985-12023-001
23. Fahsing, Rachlew & May, "Have you considered the opposite? A debiasing strategy for judgment in criminal
    investigation", 2023. https://journals.sagepub.com/doi/full/10.1177/0032258X211038888
24. "Multiple Choice Questions: Reasoning Makes Large Language Models More Self-Confident, Especially When They Are
    Wrong", IEEE Intelligent Systems, 2026. https://www.computer.org/csdl/magazine/ex/2026/04/11373205/2dZJp1Xlvoc
25. "Reasoning Models Better Express Their Confidence", NeurIPS 2025.
    https://proceedings.neurips.cc/paper_files/paper/2025/file/95ee7181fe256439dca74ec794b33bb6-Paper-Conference.pdf
