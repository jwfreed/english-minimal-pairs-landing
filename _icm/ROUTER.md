# Router — english-minimal-pairs-landing (getsoundwise.co). Read this first.

[Workflow checks](../CONTEXT.md) · [Current work](board.md)

## Step 1: pick ONE stage

| The task is…                                   | Stage folder          |
|-----------------------------------------------|-----------------------|
| A new idea, bug report or request, still vague | `stages/01_intake/`   |
| Clear goal, needs a plan or design             | `stages/02_plan/`     |
| Approved plan, ready to change code/content    | `stages/03_build/`    |
| Work done, needs a second pair of eyes         | `stages/04_review/`   |
| Reviewed, ready to merge / deploy / publish    | `stages/05_ship/`     |

## Step 2: pick ONE domain

| The task touches…                                          | Domain folder         |
|------------------------------------------------------------|-----------------------|
| Pages, SEO routes, contrast pages, exercises, copy, i18n   | `domains/seo-site/`   |
| Funnel tracking, GA4, Search Console analysis              | `domains/analytics/`  |
| Growth OS Google Sheet, Apps Script                        | `domains/growth-os/`  |
| What the app can actually do (capabilities, contrasts)     | other repo: `../english-minimal-pairs` (read its `_icm/domains/app/`) |

A task that spans both repos gets one board row in each repo, linked by id.

## Step 3: load budget

- Load: this file + the stage CONTEXT.md + the domain CONTEXT.md + the files they list.
- Anything else: write one line on `board.md` saying why, then load it.
- Search (grep/glob) before you read. Read line ranges, not whole files.
- Never paste whole files into a prompt or a cross-review when path + lines will do.
- Skip `node_modules/`, `dist/`, `.worktrees/`, `.expo/`, `temp/`, `output/`, generated files.

## Shared files (always allowed)

`board.md` (who is doing what), `PROTOCOL.md` (coordination), `ROUTING.md` (models).
