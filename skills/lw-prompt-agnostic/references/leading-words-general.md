# Leading words for agent skills

A leading word is a short term that carries a lot of meaning. You write it into a skill and repeat it. The agent picks it up and uses it in its own reasoning, so its behavior moves the way you want. The idea comes from Matt Pocock's talk ([Building Great Agent Skills: The Missing Manual](https://ai.engineer/talks/UNzCG3lw6O0-building-great-agent-skills)), chapter "Steer behavior with leading words and focused phases" at 11:29.

This file lists 251 leading words in 14 groups.

- Groups 1 to 13 hold 187 general terms for ways of working. They leave out terms from Matt Pocock's talk and repo.
- Group 52 holds 64 terms for writing agent instruction files. They work like progressive disclosure, pruning and context pointers, and some of them come from Matt Pocock's talk.
- Groups 14 to 51 hold 1,532 domain jargon terms, such as "vertical slice", grouped by the field they come from. They are in `leading-words-domain.md`. These groups include standard industry terms even when the talk also uses them. Terms inside each of these groups are sorted alphabetically.

Most terms are 1 to 4 words long and cost only a few tokens each. That is an estimate, not a measured count. Claude picked these terms, and they have not been tested in a skill. For each domain jargon group, one AI agent drafted the terms, a second agent added missing ones, and a third agent checked every term for accuracy and dropped weak or made-up ones. A fourth agent then fact-checked every row again, and a fifth agent had to agree before any fix or removal was applied. For group 52, agents drafted terms from several fields. An editor agent checked each term for accuracy. Fit was checked by one judge agent or, on a second pass, by three judges, where at least two had to agree. A critic agent then removed near-duplicates, and two more agents had to agree with each removal. Foot-in-the-door questioning was added to group 52 later on request and did not go through these agent checks. AI agents did these checks, not human experts, so check a term before you rely on it. The medicine and law groups describe reasoning habits for an agent. They are not medical or legal advice.

## How to use them

1. Pick one term for each behavior you want.
2. Define it once in the skill, for example: "Work as a tracer bullet: one thin path that works end to end, then expand." After that, use only the term.
3. Check the agent's reasoning traces for the term. If it never shows up, try a stronger term.

Avoid words like "improve", "robust", "thorough" or "good". They cost about the same number of tokens but don't name a specific method, so they change the agent's behavior very little.

## Pairs that work together

Some terms work better when you pair them, for example "happy path + edge cases", "one-way door / two-way door" and "leading / lagging indicator". If you put several of these in one skill, pick one term for each behavior and repeat it, because swapping in synonyms weakens the effect.

## Contents

### General terms

- [1. Planning and scope (10)](#1-planning-and-scope-10)
- [2. Building and design (19)](#2-building-and-design-19)
- [3. Testing and debugging (13)](#3-testing-and-debugging-13)
- [4. Reasoning and critical thinking (19)](#4-reasoning-and-critical-thinking-19)
- [5. Data and metrics (19)](#5-data-and-metrics-19)
- [6. Statistics and experiments (17)](#6-statistics-and-experiments-17)
- [7. Writing style (15)](#7-writing-style-15)
- [8. Output formats (19)](#8-output-formats-19)
- [9. Review and feedback (10)](#9-review-and-feedback-10)
- [10. Decisions and priorities (16)](#10-decisions-and-priorities-16)
- [11. Process and workflow (12)](#11-process-and-workflow-12)
- [12. Audience and product (10)](#12-audience-and-product-10)
- [13. Research and sources (8)](#13-research-and-sources-8)

### Agent instruction files

- [52. Writing agent instruction files (64)](#52-writing-agent-instruction-files-64)
  - [Like progressive disclosure (16)](#like-progressive-disclosure-16)
  - [Like pruning (30)](#like-pruning-30)
  - [Like context pointers (18)](#like-context-pointers-18)

## 1. Planning and scope (10)

| Leading word | What it makes the agent do |
|---|---|
| MVP | Build the smallest version that still delivers the core value. |
| non-goals | List what is out of scope so it doesn't drift into it. |
| definition of done | Name the check that proves the work is finished. |
| acceptance criteria | Write testable conditions the result must meet. |
| scope creep | Notice added work and push back on it. |
| critical path | Find the steps that set the finish date. |
| dependencies | List what must happen before each step can start. |
| milestones | Break the work into points you can check. |
| phased rollout | Release in stages instead of all at once. |
| work breakdown | Split a big task into small pieces that can each be done. |

## 2. Building and design (19)

| Leading word | What it makes the agent do |
|---|---|
| tracer bullet | Build one thin working path end to end first. |
| YAGNI | Leave out anything not asked for. ("You aren't gonna need it".) |
| DRY | Keep each piece of logic in one place. ("Don't repeat yourself".) |
| KISS | Pick the simplest design that works. ("Keep it simple".) |
| spike | Write throwaway code to answer one question. |
| idempotent | Make it safe to run twice with the same result. |
| fail fast | Stop at the first bad input with a clear error. |
| happy path | Handle the normal case first. |
| edge cases | Handle empty, null, zero, maximum and unusual inputs. |
| separation of concerns | Keep different jobs in different parts of the code. |
| single responsibility | Give each function or module one job. |
| pure function | Return output from input only, with no side effects. |
| guard clause | Exit early on invalid input instead of nesting code. |
| feature flag | Put new behavior behind a switch that can be turned off. |
| backward compatible | Don't break existing callers or data. |
| strangler fig | Replace an old system piece by piece. |
| least privilege | Grant only the access the task needs. |
| defense in depth | Add more than one layer of protection. |
| graceful degradation | Keep working in a reduced form when a part fails. |

## 3. Testing and debugging (13)

| Leading word | What it makes the agent do |
|---|---|
| red-green-refactor | Write a failing test, make it pass, then clean up. |
| TDD | Write the tests before the code. ("Test-driven development".) |
| regression test | Add a test that stops the bug from coming back. |
| minimal repro | Cut the failing case down to the fewest steps. |
| bisect | Halve the search space until it finds the change that broke it. |
| rubber duck | Explain the problem step by step to find the gap. |
| smoke test | Run a quick check that the basics work. |
| snapshot test | Compare the output with a saved known-good copy. |
| flaky | Suspect timing or shared state when a test fails only sometimes. |
| root cause | Fix the source of the problem, not the symptom. |
| fuzz | Throw random or malformed input at the code. |
| dry run | Show what would happen without changing anything. |
| canary | Try the change on a small slice before full release. |

## 4. Reasoning and critical thinking (19)

| Leading word | What it makes the agent do |
|---|---|
| first principles | Reason from basic facts, not from habit. |
| steelman | State the strongest version of the other side. |
| strawman | Watch for weak versions of an argument and refuse to use them. |
| pre-mortem | Assume the plan failed and list the reasons. |
| post-mortem | Review what happened, why it happened, and what to change. |
| MECE | Make groups that don't overlap and together cover everything. ("Mutually exclusive, collectively exhaustive".) |
| five whys | Keep asking "why" until it reaches the cause. |
| falsify | Look for evidence that would prove the claim wrong. |
| base rate | Compare against how often this normally happens. |
| second-order effects | Follow consequences one step past the obvious one. |
| Occam's razor | Prefer the simplest explanation that fits the facts. |
| Chesterton's fence | Learn why something exists before removing it. |
| inversion | Ask what would guarantee failure, then avoid it. |
| counterfactual | Ask what would have happened without the change. |
| confounder | Look for a third factor that drives both variables. |
| correlation vs causation | Don't claim a cause from a pattern alone. |
| Bayesian update | Change confidence in proportion to the new evidence. |
| Fermi estimate | Get a rough number from simple, stated assumptions. |
| sanity check | Test whether the result is even plausible. |

## 5. Data and metrics (19)

| Leading word | What it makes the agent do |
|---|---|
| grain | State what one row represents. |
| fan-out | Check whether a join duplicates rows. |
| denominator | Check what it divides by and whether that changed. |
| cohort | Group by start date and compare the groups over time. |
| right-censored | Treat recent periods as incomplete. |
| reconcile | Make two numbers agree and explain the gap. |
| deduplicate | Remove repeated records before counting. |
| funnel | Measure the drop-off between each step. |
| retention curve | Track the share still active over time. |
| leading indicator | Use an early signal that predicts the result. |
| lagging indicator | Use the final result, which comes in late. |
| north star metric | Tie the work to the one metric that matters most. |
| vanity metric | Spot numbers that look good but drive no decision. |
| period-over-period | Show the trend, not one isolated number. |
| outlier | Find extreme values and decide how to treat them. |
| normalize | Put numbers on a common basis, such as per user or per day. |
| run rate | Project a full period from a partial one. |
| seasonality | Account for regular weekly or yearly cycles. |
| data lineage | Trace where a number came from. |

## 6. Statistics and experiments (17)

| Leading word | What it makes the agent do |
|---|---|
| A/B test | Compare a random split of users, one group with the change and one without. |
| control group | Keep a group that does not get the change. |
| holdout | Keep a group out of the change long term to measure the real effect. |
| null hypothesis | Start from "no effect" and require evidence against it. |
| statistical significance | Check whether the result could be chance. |
| confidence interval | Give a range, not just one number. |
| p-hacking | Watch for many tries until something looks significant, and refuse to do it. |
| power analysis | Work out the sample size needed before the test. |
| MDE | State the smallest effect the test can detect. ("Minimum detectable effect".) |
| sample ratio mismatch | Check that the group sizes match the planned split. |
| novelty effect | Suspect an early lift that fades. |
| regression to the mean | Expect extreme results to drift back toward the average. |
| Simpson's paradox | Check whether a trend reverses within segments. |
| survivorship bias | Ask who is missing from the data. |
| selection bias | Check whether the sample differs from the population. |
| Goodhart's law | Watch for a metric that stops working once it becomes a target. |
| difference-in-differences | Compare the change in the treated group with the change in a control group. |

## 7. Writing style (15)

| Leading word | What it makes the agent do |
|---|---|
| BLUF | Put the answer first. ("Bottom line up front".) |
| distill | Keep only the essential points. |
| inverted pyramid | Put the most important point first and the details after it. |
| ELI5 | Explain in very simple words. ("Explain like I'm five".) |
| plain English | Use short sentences and common words. |
| active voice | Make the subject do the action. |
| show, don't tell | Use examples and evidence, not claims. |
| concrete | Use specific names, numbers and cases. |
| parallel structure | Give list items the same grammar. |
| signposting | Tell the reader what comes next. |
| terse | Use the fewest words possible. |
| skimmable | Use short paragraphs and clear breaks. |
| verbatim | Copy exactly, with no changes. |
| paraphrase | Restate in its own words. |
| neutral tone | Remove opinion and emotional language. |

## 8. Output formats (19)

| Leading word | What it makes the agent do |
|---|---|
| TL;DR | Give a two-line summary at the top. |
| one-pager | Fit everything on one scannable page. |
| executive summary | Give the decision, impact and ask for a leader. |
| checklist | Make a list of items that can be ticked off. |
| runbook | Write exact steps to operate or fix a system. |
| playbook | Write repeatable steps for a recurring situation. |
| FAQ | Organize as questions and answers. |
| changelog | List what changed, by version or date. |
| memo | Write a short internal document with a point of view. |
| RFC | Propose a design and invite comments. ("Request for comments".) |
| ADR | Record a decision, its context and its consequences. ("Architecture decision record".) |
| decision log | Track decisions over time with who made them and why. |
| glossary | Define each key term once. |
| cheat sheet | Give a dense quick reference. |
| outline | Give the structure before the full text. |
| SWOT | Sort into strengths, weaknesses, opportunities and threats. |
| pros and cons | Give a two-sided list. |
| RACI | Say who is responsible, accountable, consulted and informed. |
| user story | Write "As a [user], I want [goal], so that [reason]." |

## 9. Review and feedback (10)

| Leading word | What it makes the agent do |
|---|---|
| red team | Attack the plan as an opponent would. |
| devil's advocate | Argue the opposite side on purpose. |
| blocker vs nit | Separate "must fix" issues from minor ones. |
| Socratic | Ask questions that lead you to the answer instead of giving it. |
| critique | Judge strengths and weaknesses against a standard. |
| line edit | Improve wording sentence by sentence. |
| copy edit | Fix grammar, spelling and consistency only. |
| fact-check | Verify each claim against a source. |
| audit | Check systematically against a rule set. |
| second opinion | Review independently, without anchoring on the first answer. |

## 10. Decisions and priorities (16)

| Leading word | What it makes the agent do |
|---|---|
| one-way door | Slow down, because the decision is hard to undo. |
| two-way door | Decide fast, because the decision can be undone. |
| 80/20 | Find the few items that produce most of the result. |
| triage | Sort by urgency and handle the top items first. |
| timebox | Stop at a fixed effort limit and report. |
| trade-off | Name what each option gains and gives up. |
| opportunity cost | Count what is given up by choosing this. |
| sunk cost | Ignore past spending when deciding. |
| ROI | Compare value gained with cost. ("Return on investment".) |
| expected value | Weight each outcome by its probability. |
| Eisenhower matrix | Sort tasks by urgent and important. |
| RICE | Score by reach, impact, confidence and effort. |
| MoSCoW | Label each item must, should, could or won't. |
| satisfice | Stop at "good enough" instead of the best possible. |
| cost of delay | Count what waiting costs. |
| bias for action | Act on a reasonable choice instead of waiting. |

## 11. Process and workflow (12)

| Leading word | What it makes the agent do |
|---|---|
| checkpoint | Pause for confirmation before continuing. |
| handoff | Write down what the next person needs to continue. |
| escalate | Raise the issue to someone who can decide. |
| rollback plan | Know how to undo the change before making it. |
| blameless | Focus on the system, not the person. |
| retro | Ask what went well, what didn't, and what to change. |
| WIP limit | Cap how many things are in progress at once. ("Work in progress".) |
| iterate | Make small improvement cycles. |
| kaizen | Make continuous small improvements. |
| SLA | Meet a committed time or quality target. ("Service level agreement".) |
| DRI | Name one owner for each item. ("Directly responsible individual".) |
| incident | Treat it as urgent: contain it, communicate, then fix it. |

## 12. Audience and product (10)

| Leading word | What it makes the agent do |
|---|---|
| elevator pitch | Explain it in 30 seconds. |
| talking points | Give short points a speaker can say aloud. |
| persona | Write for one specific type of user. |
| jobs to be done | Focus on what the user is trying to get done. |
| pain point | Name the user's specific frustration. |
| value proposition | State why someone should care. |
| stakeholder map | List who is affected and how much they care. |
| objection handling | Expect pushback and prepare answers. |
| layperson | Assume no technical background. |
| executive audience | Lead with impact and the decision needed. |

## 13. Research and sources (8)

| Leading word | What it makes the agent do |
|---|---|
| primary source | Use the original record, not a summary of it. |
| cite | Link each claim to its source. |
| triangulate | Confirm the claim with more than one independent source. |
| ground truth | Check against the real, observed outcome. |
| provenance | Track where the information came from. |
| canonical | Use the official, authoritative version. |
| literature review | Survey what is already known first. |
| recency check | Confirm the information is still current. |

## 52. Writing agent instruction files (64)

These terms work like progressive disclosure, pruning and context pointers. Use them when you write or maintain instruction files for any agent or model, such as `SKILL.md`, `AGENTS.md`, `copilot-instructions.md`, `*.instructions.md` and `*.agents.md`. "Progressive disclosure" itself is in group 28 of `leading-words-domain.md`, where it has its UX meaning. Foot-in-the-door questioning applies foot-in-the-door, a persuasion technique in group 39 of `leading-words-domain.md`, to the questions an agent asks a person. Use it rather than "piecemeal leading" or "incremental leading", which are not established terms. Terms inside each family are sorted alphabetically.

### Like progressive disclosure (16)

| Leading word | What it makes the agent do |
|---|---|
| appendix | Move reference material, long examples and edge cases out of the main flow into a separate trailing section or file. |
| conditional content | Include a section or file only when its stated condition applies, such as a language, platform or task. |
| context bloat | Remove instructions, examples and reference text the current task does not use from the always loaded file. |
| context rot | Keep context lean because accuracy drops as input grows, pruning stale detail and loading fresh detail only when needed. |
| dynamic few-shot | Pick only the stored examples most similar to the current input instead of embedding every example in the prompt. |
| entry point | Start from the one designated top file and open other files only when it points you there. |
| foot-in-the-door questioning | Ask the user one small, easy question first, then build to bigger questions one at a time. |
| front matter | Put a short name and description block at the top so agents judge relevance before reading the body. |
| hierarchical summarization | Summarize detail into short parent summaries level by level, and open the detail beneath only when a summary falls short. |
| hot path | Keep the steps used on almost every run in the main file and move rare cases out. |
| hub and spoke | Keep a short central file that routes to focused detail files, each covering one topic. |
| information scent | Label every link and section clearly so the agent can predict its contents before opening it. |
| need-to-know | Give each step only the facts it requires and hold back the rest until a later step asks. |
| quick start | Lead with the minimal steps that produce a working result and link to full reference for the rest. |
| token budget | Treat context space as limited and spend tokens only on instructions that change the current output. |
| wall of text | Break dense undivided instruction blocks into headed sections and move deep detail into linked files. |

### Like pruning (30)

| Leading word | What it makes the agent do |
|---|---|
| bloat | Treat growth in length that adds no new behavior as a defect and cut it back. |
| boilerplate | Cut generic filler the model already follows by default and keep only project-specific guidance. |
| cargo cult | Drop rules copied from other projects that nobody can explain or tie to this project's needs. |
| consolidation | Merge overlapping rules from several places into one clear statement and delete the scattered copies. |
| content governance | Define who may add, change or remove rules and how often the file is reviewed and pruned. |
| content inventory | List every instruction with its source, owner and purpose before deciding what to keep or remove. |
| content lifecycle | Track each instruction from creation through review to retirement, and retire it when it stops applying. |
| context clash | Resolve or remove instructions that contradict each other instead of leaving the model to pick one. |
| context confusion | Remove superfluous tools and rules that the model may wrongly apply to unrelated tasks. |
| context poisoning | Purge wrong facts or hallucinations from persistent files so they stop being repeated as truth. |
| cruft | Strip leftover rules, notes and workarounds that no longer serve any current purpose. |
| deprecation | Mark a superseded rule as deprecated, point to its replacement, then delete it after a stated grace period. |
| design by committee | Give the file one owner and purpose, rejecting rules added to placate each contributor that blur or contradict it. |
| documentation debt | Treat outdated, missing or duplicated instructions as debt and pay it down before adding new rules. |
| documentation drift | Check that instructions still match the real code, tools and workflow, and correct any that diverged. |
| evergreen content | Phrase rules so they stay true over time, and keep dated specifics like versions in one easily updated place. |
| lava flow | Question old rules kept only because nobody knows if removing them is safe, then test and remove them. |
| link rot | Verify every referenced path, file and URL still resolves, and fix or remove broken references. |
| lint | Run automated checks on instruction files for broken links, duplicates, banned phrases and formatting before merging. |
| one in, one out | Remove or merge an existing rule whenever adding a new one, so the file never grows unchecked. |
| orphaned content | Find instruction files or sections that nothing links to or loads, then link them in or delete them. |
| overspecification | Cut steps the model would do well unaided and keep only constraints that actually change the outcome. |
| pruning | Remove duplicated, stale, contradictory or behavior-neutral instructions so the file stays small, current and auditable. |
| review date | Give each rule a date to recheck it, then confirm, update or remove it when that date arrives. |
| shadowed rule | Find rules that never apply because an earlier or broader rule always overrides them, then remove them. |
| single source of truth | Keep each rule in one file only and point to it from everywhere else instead of copying it. |
| sunset clause | Give each temporary rule an expiry date or condition and delete it when that passes unless someone renews it. |
| thin content | Expand or delete rules that only name a topic or heading without giving the agent usable guidance. |
| tombstone | Leave a short note saying which rule was removed and why, so nobody re-adds it blindly. |
| via negativa | Improve the file by removing rules rather than adding new guidance on top. |

### Like context pointers (18)

| Leading word | What it makes the agent do |
|---|---|
| anchor link | Point to the specific heading inside a file rather than the whole file, so only that section gets read. |
| backlink | Record which files point to a document so every referrer gets updated when it moves or changes. |
| circular reference | Check that instruction files never point to each other in a loop that never reaches the detail. |
| codebase map | Describe where each major area of the code lives so the agent opens the right files instead of guessing. |
| context offloading | Write bulky notes and results to files and keep only a short pointer to them in context. |
| context pointer | Point to the file, link or skill holding the detail instead of copying it, and say when to follow it. |
| file:line reference | Cite the exact file path and line number where the code or rule lives instead of quoting it. |
| glob pattern | Point to a whole set of related files with one wildcard path instead of listing each file. |
| manifest | List every available instruction file with a one-line purpose so the agent can pick what to open. |
| permalink | Link to a stable, version-pinned URL or commit path so the pointer keeps resolving to the same content. |
| pogo-sticking | Watch for agents opening a linked file and leaving without using it, then fix the link label or the file. |
| redirect | Leave a short forwarding note at the old location when moving content so existing pointers still lead somewhere. |
| relative path | Write file pointers relative to the repository or current file so they still resolve after moves or clones. |
| scope note | Open each referenced file with a note saying when it applies and which file to use instead. |
| see also | End a section with pointers to related files the agent should read only when the task extends there. |
| symlink | Link one shared instruction file into each tool's expected location instead of keeping divergent copies. |
| transclusion | Include shared content by reference so edits to the source appear in every file that embeds it. |
| URI | Reference a resource by its stable path or link instead of describing in words where to find it. ("Uniform resource identifier".) |
