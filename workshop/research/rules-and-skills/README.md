# Writing rules and skills for a coding agent

What is measured about the way a rule or a skill is written, and what we decided from it. Searched on 2026-12-24, from
abstracts, excerpts and result tables, not from the full papers. Most studies are less than a year old, many test one
model, and none measures rules of method (TDD, DDD) on a real project: every decision below is a transposition.

## What we decided

| Decision | Where it lives |
|---|---|
| A skill is declarative or procedural, and follows the template of its kind | `workshop/templates/` |
| A skill is short; long examples and what is looked up go in files beside it | the `Reference` section |
| A skill holds no reason; the reason is in `PHILOSOPHY.md` | the `Rationale` line |
| A rule is one direct sentence, on one thing a reviewer can see in the finished work | `kit/rules/` |
| What a machine can check is checked by a machine, not by a rule | the project's proof command |

## Rules

| Finding | Measure | Strength | Source |
|---|---|---|---|
| A direct instruction is followed more than a conditional one ("If you…, do…") | Opus 5: 78% against 64%. Sonnet 5: 72% against 36% | one policy, one sentence per style, 86 tasks, 4 harness-model pairs | [1] |
| Adding the reason does not help | Opus 5: 78% without, 77% with. Sonnet 5: 72% without, 49% with | same study | [1] |
| "Never X without Y" is followed less than the direct form | Sonnet 5: 17% against 72% | same study; the sentence was a double negation | [1] |
| The rules that help bound an action; the ones that harm are vague directives | helpful: "do not refactor unrelated code", "do not install new dependencies", "do not modify unrelated files"; harmful: "follow code style", "handle edge cases" | 35 tasks, Opus 4.6 only, modest by the authors' own word | [2] |
| A plain "Do not X" is respected | X in 0 of 2,100 answers, against 38 of 2,100 for the positive form and 436 with no rule | pre-registered, six models, a blog post | [3] |
| Each instruction is followed less as their number grows | Sonnet 4.6: 96% with one, 60% with twenty | several studies agree | [4] [5] |
| Up to 50 rules, task success does not fall | 59% to 67% whatever the count | measures success, not the respect of each rule | [2] |
| Even well written, a rule is not always followed | 78% at best, for a simple rule a program can check | same study as the first row | [1] |
| A context file does not raise task success, and costs | no significant gain, cost +20% | two independent studies agree on success | [6] [7] |
| Position in the file, its length and its structure did not change compliance | reported by [1] from an earlier study | not read | [1] |

Negation looks contradictory across [1], [2] and [3]. Our reading, which is an interpretation: precision matters, not
negation. A single negation that bounds an action holds; a double negation has to be untangled.

**What we take for a rule:**

1. One sentence in the imperative, verb first.
2. No "If" or "When" at its head; a condition comes after.
3. One thing per rule, that a reviewer can see in the finished work.
4. A prohibition is fine when it bounds an action, in a single negation.
5. No reason in the rule.
6. Few rules per role.
7. What a machine can check leaves the rules.

## Skills

| Finding | Measure | Strength | Source |
|---|---|---|---|
| Curated skills raise the pass rate | 33.9% to 50.5%, over 87 tasks and 18 configurations; 13 tasks get worse | solid on this benchmark | [8] |
| A skill the agent writes alone, just before the task, does worse than no skill | -8 to -11.5 points on three configurations | same benchmark | [8] [9] |
| A skill refined against an evaluation closes about half the gap to a human-written one | 47% to 67% of the gap | one study | [10] |
| Short beats exhaustive | lift: compact +19.0, standard +21.5, detailed +14.5, comprehensive +0.7 | same benchmark | [9] |
| Two or three skills on a task beat four or more | +19.0 against +10.1 | same benchmark | [9] |
| On ordinary engineering tasks most skills change nothing | 92 of 98 skills without significant effect; the few that help supply a procedure the agent would skip | one study | [11] |

The self-written skill of [8] has no person, no research, no trial and no evaluation behind it. A skill written by an
agent with a person steering, from research, and corrected against an evaluation is on the curated side of that
comparison, and [10] measures that it is the evaluation that makes the difference.

### The two kinds of skill

- Claude Code's documentation names two types of skill content: reference content (knowledge applied to the work in
  progress: conventions, patterns, style guides, domain knowledge) and task content (step-by-step instructions for one
  action). It advises that a task skill be started by the person [12].
- The skill authoring guide speaks of degrees of freedom instead: high (text, several valid approaches), medium (a
  preferred pattern), low (fragile operations, an exact sequence). It recommends numbered steps for complex operations,
  and a short guide that points to files beside it [13].
- The Agent Skills format keeps one key, `metadata`, for a skill's own keys; of a skill's header an agent reads only
  `name` and `description` [12] [14].
- The distinction is older than agents: declarative and procedural knowledge in cognitive psychology, and how-to guides
  against reference in the Diátaxis documentation framework. Stated from memory, not looked up.
- The doctrine then know-how shape, and the reasons kept out of the loaded file, come from Josian Chevalier's
  `claude-home` (`philosophy/three-layer-harness.md`). It is a practice, not a measure; its own author dropped the split
  in his prompt modules.

## Sources

1. Do Coding Agents Follow AGENTS.md? The Effect of Policy Wording on Instruction Compliance. https://arxiv.org/html/2611.04367
2. Guardrails Beat Guidance: A Large-Scale Study of Rules, Skills, and Persistent Configuration for Coding Agents. https://arxiv.org/html/2604.11088
3. Negative instructions for AI agents: does "don't do X" backfire? A pre-registered test on six models. https://max.nardit.com/articles/negation-in-agent-instructions
4. Instruction Stacking Collapse. https://arxiv.org/html/2608.02639
5. How Many Instructions Can LLMs Follow at Once? (IFScale). https://arxiv.org/html/2507.11538
6. Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents? https://arxiv.org/html/2602.11988
7. Do Context Files Help Coding Agents? A Two-Agent Ablation Study on Real Repositories. https://aclanthology.org/2026.realm-1.5
8. SkillsBench: Benchmarking How Well Agent Skills Work Across Diverse Tasks. https://arxiv.org/html/2602.12670v4
9. SkillsBench 1.1. https://www.skillsbench.ai/blogs/skillsbench-1-1
10. SkillAxe: Sharpening LLM-Authored Agent Skills Through Evaluation-Guided Self-Refinement. https://arxiv.org/html/2606.10546
11. SWE-Skills-Bench: Do Agent Skills Actually Help in Real-World Software Engineering? https://arxiv.org/html/2603.15401
12. Claude Code documentation, Extend Claude with skills. https://code.claude.com/docs/en/skills
13. Skill authoring best practices. https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices
14. Agent Skills specification. https://agentskills.io/specification

Found by the same search and not used above: On the Impact of AGENTS.md Files on the Efficiency of AI Coding Agents
(https://arxiv.org/html/2601.20404), What Makes an Agent Skill Effective? (https://arxiv.org/html/2612.12725).
