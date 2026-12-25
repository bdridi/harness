# Harness

![plugin: mainstay](https://img.shields.io/badge/plugin-mainstay-1f6feb) ![marketplace: bdridi](https://img.shields.io/badge/marketplace-bdridi-8250df) ![format: Agent Skills](https://img.shields.io/badge/format-Agent_Skills-555555) ![installs for Claude Code](https://img.shields.io/badge/installs_for-Claude_Code-d97757) ![status: in progress](https://img.shields.io/badge/status-in_progress-9a6700) ![licence: MIT](https://img.shields.io/badge/licence-MIT-2da44e)

My own harness for coding agents: the skills I use in every project, and how each one was made.

```
PHILOSOPHY.md what I believe, and what in the kit applies it; no agent loads it
kit/          what ships
  skills/     digest, design-walkthrough, clean-code, tdd, ddd, ux
  rules/      one checkable practice per file, in clusters: tdd, bdd, ddd, clean-code, ux
  meditations.md  reflexes for moments that come back in any work; read by every session
workshop/     how the kit is made; never shipped
  research/   by topic, shared by every skill: a synthesis and its raw notes
  digest/     the findings behind the skill's rules, and its trials
install       links the skills and imports the meditations, for Claude Code
```

## Install

```sh
./install
```

Each skill of `kit/skills/` becomes a link in `~/.claude/skills`, so a change here is live at once. An entry of that
folder that is not a link is left alone. `~/.claude/CLAUDE.md` gets one line that imports `kit/meditations.md`; the
rest of that file is not touched.

### As a plugin

`kit/` is also a Claude Code plugin, and the plugin is named **mainstay**: the stay that holds the mainmast, and what
one leans on. This repository keeps the name of what it is, a harness; the plugin has a name of its own, because it
is the prefix of every skill once installed, and `harness` alone would not say whose.

```
/plugin marketplace add bdridi/agent-plugins
/plugin install mainstay@bdridi
```

A skill then carries the plugin's name: `/mainstay:digest`. The plugin ships the skills and the rules; it does not
import the meditations. Use `./install` or the plugin, not both, or every skill shows twice.

## Skills

| Skill | Kind | Started by | What it does |
| --- | --- | --- | --- |
| `digest` | ![declarative](https://img.shields.io/badge/declarative-0969da) | ![agent or person](https://img.shields.io/badge/any-8250df) | Shapes an answer so a person understands it at a glance in the terminal. |
| `design-walkthrough` | ![procedural](https://img.shields.io/badge/procedural-bc4c00) | ![run by hand](https://img.shields.io/badge/person-1a7f37) | Walks a person through a solution before it is coded, one domain tension per turn. |
| `clean-code` | ![declarative](https://img.shields.io/badge/declarative-0969da) | ![opened by the agent](https://img.shields.io/badge/agent-6e7781) | How to write code the next person reads without effort. |
| `tdd` | ![procedural](https://img.shields.io/badge/procedural-bc4c00) | ![opened by the agent](https://img.shields.io/badge/agent-6e7781) | The test-first cycle, one behaviour at a time. |
| `ddd` | ![declarative](https://img.shields.io/badge/declarative-0969da) | ![opened by the agent](https://img.shields.io/badge/agent-6e7781) | How to design, name and structure a product after its business domain. |
| `ux` | ![declarative](https://img.shields.io/badge/declarative-0969da) | ![opened by the agent](https://img.shields.io/badge/agent-6e7781) | How to design what a person sees and does, and to agree a screen before it is coded. |

![declarative](https://img.shields.io/badge/declarative-0969da) how to do it well; ![procedural](https://img.shields.io/badge/procedural-bc4c00) what to do, in which order.
![opened by the agent](https://img.shields.io/badge/agent-6e7781) opened by the agent when the work calls for it; ![run by hand](https://img.shields.io/badge/person-1a7f37) run by hand (`/design-walkthrough`); ![agent or person](https://img.shields.io/badge/any-8250df) by the person
(`/digest`) or by an agent whose instructions ask for it.

## Rules

![tdd](https://img.shields.io/badge/tdd-2-57606a) ![bdd](https://img.shields.io/badge/bdd-3-57606a) ![ddd](https://img.shields.io/badge/ddd-4-57606a) ![clean-code](https://img.shields.io/badge/clean--code-4-57606a) ![ux](https://img.shields.io/badge/ux-3-57606a)

16 rules in five clusters. A rule is one sentence of plain text, with no header: its file name is its id. Nothing installs them: name
the files or the folders an agent must read, in its instructions or in the tool that launches it.

## Licence

MIT: copy it, change it, use it. See `LICENSE`.

The board of `design-walkthrough` started from Josian Chevalier's `claude-home`; what came from it and what changed
is in `kit/skills/design-walkthrough/ORIGIN.md`.
