# Raw excerpts behind the synthesis

Collected on 2026-12-26 with a web search tool that returns excerpts of each page. Nothing here was read in full: each
quote is an excerpt of an abstract, a result section or a later paper citing the study. The numbers are those of
`../README.md`.

## The need

**[1] Lindvall & Sandahl 1998.** "The correctness of the prediction is high while problems with underprediction have
been identified – many more classes than predicted are changed. We have also found that project developers are unaware
of their own positive and negative capabilities in predicting change." "There is a total of 136 classes in release R4.
Of these 30 were predicted to be changed. Our analysis of the source code showed that 94 classes were actually changed
[…] only 31.0% (30/94) of the number of changed classes were predicted." From a later book chapter citing it: "all of
the classes that were predicted to be changed were in fact changed"; "the number of changed classes divided by the
number of predicted classes ranged from 1.0 to 7.0".

**[2] Lindvall 1998.** "The study shows a general underprediction and that the accuracy of the prediction deteriorated
with increasing level of detail."

**[5] Sterman 1989.** "subjects are shown to be insensitive to the feedbacks from their decisions to the environment."

**[6] Diehl & Sterman 1995.** "performance deteriorated dramatically with increasing time delays and feedback effects,
and most were outperformed by the do-nothing rule in the complex conditions." "Subjects' understanding of complex
feedback settings declines as delays between cause and effect increase and as actions have stronger side effects."

Also seen, not used: a 2015 study of automated dynamic impact analysis, precision 38 to 50% and recall 50 to 56%
(https://www.sciencedirect.com/science/article/abs/pii/S0164121215000424). It measures a tool, not a person or a model.

## What helps people

**[4] Mitchell, Russo & Pennington 1989.** Abstract: "In the first experiment, temporal perspective showed little
influence while outcome uncertainty strongly affected the nature of explanations for events. Explanations for sure
events tended to be longer, to contain a higher proportion of episodic reasons, and to be expressed in past tense."
The "+30% reasons" figure is not in the abstract: it is how [3] and [12] cite the study ("This 'prospective hindsight'
effect increased the number of reasons for the event's occurrence by approximately 30%").

**[3] Veinott, Klein & Wiggins 2010.** "the Premortem method, imagining that a plan has failed and then generating
reasons to explain why, reliably reduced confidence more than each of the other conditions". "the PreMortem
(M= -25.0, t(173)= -10.93, p <.0001), PRO-CON (M= -14.0 […]) and CON only methods (M= -12.4 […]) all reduced confidence
more than the BASELINE (no reduction) or CRITIQUE conditions."

**[11] Journal of Enterprise Transformation 2016.** "teams using the premortem technique identified better quality
risks, more quality changes to the plan, and identified more black swan risks than their brainstorming counterparts."
Authors not shown in the excerpt.

**[12] Peabody 2017.** "In Experiment 1, 52 Army Cadets […] When teams used the Premortem they had fewer fouls and less
fixation with no change in planning and execution time. In Experiment 2, 72 individual participants […] no
statistically significant difference in the number of reasons and solutions generated between methods. […] Experiment
3 […] Eighty-two participants generated more reasons with the Premortem Method than the Worst-Case Scenario Method".
"The failure frame and prospective hindsight mechanism alone do not reduce overconfidence; group discussion is an
important factor."

**[21] Roose, Lehman & Veinott 2023.** "teams identified 17.8 unique reasons on average for project failure and 16.7
mitigations […] surprisingly few teams revised their plans to scale back the game design complexity."

**[22] Lord, Lepper & Preston 1984.** "the induction of a consider-the-opposite strategy had greater corrective effect
than more demand-laden alternative instructions to be as fair and unbiased as possible."

**[9] Hirt & Markman 1995.** "considering any plausible alternative outcome for an event, not just the opposite
outcome, leads participants to simulate multiple alternatives, resulting in debiased judgments."

**[23] Fahsing, Rachlew & May 2023.** "the police officers in the consider-the-opposite condition reported
significantly more of the gold-standard hypotheses (M = 51.6, SD = 29.2) compared to the control condition (M = 30.0,
SD = 25.9), t(98) = 3.99, p < 0.001, d = 0.7".

Mixed result, seen: Greitemeyer 2023, on beliefs about COVID-19, "both corrective strategies reduced some forms of
expectancy-confirming information processing, but the effects were inconsistent"
(https://onlinelibrary.wiley.com/doi/full/10.1111/jasp.12968).

## What can go wrong

**[7] Koehler 1991.** "people who explain or imagine a possibility then express greater confidence in the truth of that
possibility. […] any task that requires that a hypothesis be treated as if it were true is sufficient to increase
confidence in the truth of that hypothesis."

**[8] Tversky & Kahneman 1983.** "A detailed scenario consisting of causally linked and representative events may
appear more probable than a subset of these events (Slovic, Fischhoff, & Lichtenstein, 1976). This effect contributes
to the appeal of scenarios and to the illusory insight that they often provide."

**[10] Sanna, Schwarz & Stocker 2002.** "Participants listed either few (2) or many (10) thoughts about how an event
might have turned out otherwise. Listing many counterfactual thoughts was experienced as difficult and consistently
increased the hindsight bias". Roese & Vohs 2012: "the consider-the-opposite strategy is most effective if restricted
to consideration of no more than two or three alternative explanations."

## Language models

**[13] METER, ACL 2026.** "we observe substantial drops in intervention (-15.78%) and counterfactual reasoning
(-26.27%). […] higher-level tasks suffer from a lack of faithfulness to the provided context." "Higher-level tasks
underutilize the provided context, relying instead on internal priors."

**[14] MDC-Bench, Findings of ACL 2026.** "chains with lengths less than or equal to four are defined as short chains
[…] the performance of models on tasks involving long causal chains is inferior to that on short causal chain tasks."

**[15] WhatIfBench, Findings of EMNLP 2026.** "even the strongest model reaches only a 64.62% final score. Further
analysis reveals persistent causal gaps, premise drift, and topology fragmentation, suggesting that fluent
counterfactual narratives often mask fragile causal processes."

**[16] Long-horizon simulation, Findings of ACL 2025.** "a dataset of 100 indirect harm scenarios, testing models'
ability to foresee adverse, non-obvious outcomes from seemingly harmless user prompts. Our approach achieves not only
over 20% improvement on the new dataset". "incorporating explicit consequence modeling provides a meaningful advantage
in identifying subtle forms of harm that might escape detection by other approaches."

**[17] Design rationale, ACM TOSEM 2026.** "the Precision of LLM-generated DR with the three prompting strategies
ranges from 0.267 to 0.278, Recall from 0.627 to 0.715 […] 64.45–69.42% of the arguments of DR not mentioned by human
experts are also helpful, 4.12–4.87% of the arguments have uncertain correctness, and 1.59–3.24% of the arguments are
potentially misleading." Models: gpt-3.5-turbo, gpt-4-0613, gemini-1.0-pro, llama3-8B, mistral-7B.

**[18] ADR violations, ICSA 2026.** "980 ADRs across 109 GitHub repositories […] substantial agreement and strong
accuracy for explicit, code-inferable decisions. Accuracy falls short for implicit or deployment-oriented decisions
that depend on deployment configuration or organizational knowledge."

**[19] Multi-agent debate, UFBA 2026.** "encouraging the models to follow reasoning processes inspired by human
architects did not improve agreement with recorded ADR decisions." "information richness and model capability exert
greater influence than orchestration complexity alone." It measures agreement with the decision that was recorded, not
whether that decision turned out well.

**[20] Sycophancy in code smell detection, preprint 2026.** "Decision Flip Rates reaching up to 72% and False Alignment
Rates exceeding 90% […] EGDP reduces decision instability […] lowering Decision Flip Rates to as low as 12%".
Related: "Challenging the Evaluator: LLM Sycophancy Under User Rebuttal", Findings of EMNLP 2025, models "show
increased susceptibility to persuasion when the user's rebuttal includes detailed reasoning, even when the conclusion
of the reasoning is incorrect" (https://aclanthology.org/2025.findings-emnlp.1222.pdf).

**[24] IEEE Intelligent Systems 2026.** "Models tend to be more confident when they reason before answering. This
increase in self-confidence occurs both when the model response is correct and when it is incorrect, and is
systematically larger when the response is incorrect."

**[25] NeurIPS 2025.** Reasoning models "achieve strictly better confidence calibration than their non-reasoning
counterparts in 33 out of the 36 settings."

Also seen, on the conjunction fallacy in models: "A Peek into Token Bias", EMNLP 2024, models are swayed by
contextually misleading options in conjunction problems (https://aclanthology.org/2024.emnlp-main.272.pdf).

## Searched and not found

- A study of a "second-order thinking" or "and then what?" prompt on a coding agent or on design decisions.
- A study that replays past architecture decisions and scores a model against what happened afterwards.
- A measure of how often a model, unprompted, stops at the first consequence. Our claim that it does is from use.
