# Harness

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

- **digest** (`/digest`): shapes an answer so a person understands it at a glance in the terminal.
- **design-walkthrough** (`/design-walkthrough`): walks a person through a solution before it is coded, one domain
  tension per turn.

- **clean-code**: how to write code the next person reads without effort.
- **tdd**: the test-first cycle, one behaviour at a time.
- **ddd**: how to design, name and structure a product after its business domain.
- **ux**: how to design what a person sees and does, and to agree a screen before it is coded.

`design-walkthrough` is run by hand; `digest` by the person or by an agent whose instructions ask for it; the four
others are opened by the agent when the work calls for them.

## Rules

16 rules in five clusters. A rule is one sentence of plain text, with no header: its file name is its id. Nothing installs them: name
the files or the folders an agent must read, in its instructions or in the tool that launches it.
