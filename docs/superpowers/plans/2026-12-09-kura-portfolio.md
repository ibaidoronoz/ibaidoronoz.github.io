# Kura on the portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show Kura as a featured project, in English and Spanish, with its real connections to Kitto, Kairos and Plutus.

**Architecture:** Data only: YAML entries, two case studies, a logo and counters. No component, schema or CSS change. The build (Zod and `assertCaseStudies`) is the test.

**Tech Stack:** Astro, YAML, Markdown, sharp, Chrome headless for the CV PDFs.

**Spec:** `docs/superpowers/specs/2026-12-09-kura-portfolio-design.md`

> Changed after execution: the Kura page is now short and plain-language; the spec is current, the copy below is not.

## Global Constraints

- The repository and `dist/` are public: no bank names, no other person's name, no personal financial circumstances, no amounts, hosts, ports or internal addresses. The shared account is only "a joint account".
- Plutus only **compares** Kura's data with its CSV imports. Never say Plutus consumes or replaces anything.
- One-liners ≤ 140 characters. British spelling. No banned words (`.claude/skills/copy`).
- Commit only when Ibai asks, on `development`. The commit steps below wait for that.

## Review Focus

- A private detail reaching `dist/` in either language: expected none (Task 3, Step 2).
- Two featured projects sharing an `order`: expected 1–8 without gaps (Task 1, Step 3).
- Spanish diagram with a node count or order different from English: expected the same five (Task 1).
- Eight featured cards at desktop and mobile width: expected no hole and no clipped card (Task 3, Step 3).
- A CV PDF gaining a page after regeneration: expected the same page count as before (Task 2).

---

### Task 1: Kura entry, logo, case studies and cross-links

**Files:**
- Create: `public/logos/kura.png`, `src/content/case-studies/kura.md`, `src/content/case-studies/es/kura.md`
- Modify: `src/data/projects.yaml`, `src/data/projects.es.yaml`
- Modify: `src/content/case-studies/{kitto,kairos,plutus}.md` and the same three under `es/`

**Interfaces:**
- Produces: project id `kura`, pages `/projects/kura` and `/es/projects/kura`.

- [ ] **Step 1: Re-check the facts and count tests on a clean copy of Kura**

Add a temporary worktree of `origin/development` of the Kura repository in the scratchpad (the main checkout has uncommitted work: do not touch it). Run its virtualenv's `python -m pytest` there, and `npm ci; npm run test` in its `frontend`. Remove the worktree afterwards.

`TESTS` = backend passed + frontend passed, rounded down to the hundred, plus `+` (for example `1,000+`; Spanish `1.000+`). Any failure: stop and report.

Read `PLAN.md` phase 2: if the 14 unattended days are now met, drop the maturity sentence from both studies.

- [ ] **Step 2: Create the logo**

Resize the Kura repository's `frontend/public/kura-512.png` to 256×256 PNG with `sharp` into `public/logos/kura.png`. Expected: under 100 KB.

- [ ] **Step 3: Add the entry and renumber**

In `src/data/projects.yaml`, before `plutus`; then set `order`: plutus 4, engineering-platform 5, txango 6, kairos 7, nakama 8.

```yaml
- id: kura
  logo: /logos/kura.png
  accent: '#10b981'
  name: Kura
  tier: featured
  order: 3
  areas: [fintech-data]
  status: active
  oneLiner: "My bank accounts, pulled automatically and categorised, so I know every month what I earned, spent, invested and saved."
  fact: { value: '4', label: 'bank queries per account a day, at most' }
  diagram:
    kind: flow
    highlight: 1
    nodes:
      - { title: Bank, sub: 'PSD2 · CSV' }
      - { title: Reconcile, sub: 'no duplicates' }
      - { title: Classify, sub: 'rules · local model' }
      - { title: Savings, sub: 'EUR · monthly' }
      - { title: Contracts, sub: 'read-only' }
  highlights:
    - "Bank movements arrive on their own through PSD2 open banking, with CSV import as plan B"
    - "Accounts in several currencies, reported in euros at the ECB rate of each movement's day"
    - "Rules and a local model classify; what I corrected by hand is never overwritten"
    - "Connected to my other finance apps through read-only contracts"
  underTheHood:
    - "FastAPI and SQLite in WAL, React front end; a single process, so two syncs never burn the bank quota"
    - "Imports are idempotent on source and bank reference; money is stored as integer minor units"
    - "The learning model is payee and word statistics: explainable, on my machine, no external AI"
    - "Every change to a category writes an audit row with before and after"
  stack: [Python, FastAPI, SQLAlchemy, SQLite, React, TypeScript, Vite, Tailwind]
```

In `src/data/projects.es.yaml`:

```yaml
- id: kura
  diagram:
    nodes:
      - { title: Banco, sub: 'PSD2 · CSV' }
      - { title: Conciliar, sub: 'sin duplicados' }
      - { title: Clasificar, sub: 'reglas · modelo local' }
      - { title: Ahorro, sub: 'EUR · al mes' }
      - { title: Contratos, sub: 'solo lectura' }
  oneLiner: "Mis cuentas bancarias, sincronizadas y clasificadas solas, para saber cada mes cuánto ingreso, gasto, invierto y ahorro."
  highlights:
    - "Los movimientos llegan solos por open banking PSD2, con importación CSV como plan B"
    - "Cuentas en varias divisas, con informes en euros al cambio del BCE del día de cada movimiento"
    - "Reglas y un modelo local clasifican; lo que corrijo a mano nunca se sobrescribe"
    - "Conectado con mis otras apps de finanzas mediante contratos de solo lectura"
  underTheHood:
    - "FastAPI y SQLite en modo WAL, React en el frontend; un solo proceso, para que dos sincronizaciones no gasten el cupo del banco"
    - "Las importaciones son idempotentes por origen y referencia del banco; el dinero se guarda en unidades menores enteras"
    - "El modelo que aprende es estadística de comercios y palabras: explicable, en mi equipo, sin IA externa"
    - "Cada cambio de categoría deja una fila de auditoría con el antes y el después"
  fact: { label: "consultas al banco por cuenta y día, como mucho" }
```

- [ ] **Step 4: Write `src/content/case-studies/kura.md`**

```markdown
---
project: kura
title: One clean copy of every bank movement
draft: false
decisions:
  - title: "Never lose, never duplicate"
    body: "Movements match on the bank's own reference first and cautiously by amount and date after that. A booked movement replaces its pending version."
    why: "A budget with one movement counted twice is worse than no budget."
  - title: "What I fixed by hand stays fixed"
    body: "Each classification records whether it came from me, a rule or the model. Neither rules nor the model overwrite my edits."
    why: "Automation that undoes corrections gets switched off."
  - title: "A model I can explain"
    body: "It counts payees and words on my own machine. High confidence applies itself and can be undone; the middle band is only suggested."
    why: "Bank movements are not data to send to someone else's model."
  - title: "Others read, only Kura writes"
    body: "Sibling apps get versioned read-only contracts, never the live tables to write to."
    why: "Two writers on the same money means nobody knows which figure is right."
stats:
  - { value: 'TESTS', label: 'backend and frontend tests' }
  - { value: '4', label: 'bank queries per account a day, at most' }
  - { value: '3', label: 'apps connected by read-only contracts' }
flow:
  - { label: 'Sources', sub: 'PSD2 · CSV' }
  - { label: 'Reconcile', sub: 'pending · duplicates' }
  - { label: 'Transfers', sub: 'own accounts' }
  - { label: 'Classify', sub: 'rules · model' }
  - { label: 'Savings', sub: 'EUR · monthly' }
  - { label: 'Contracts', sub: 'read-only' }
---
```

Then these sections, in prose, with these facts and no others:

- `## The problem`: the same money was spread over several apps and copied by hand; the budgeting tool tried before (Actual Budget) had no currencies and did not connect to the rest.
- `## Constraints`: zero cost; roughly four unattended PSD2 queries a day per account; runs at home behind single sign-on; money must reconcile.
- `## Architecture`: one FastAPI process with the scheduler inside; SQLite in WAL; amounts as integers; ECB rates, a missing rate is an error and never a silent zero; reconciliation translated from Actual Budget (MIT).
- `## How it connects`:
  - [Kitto](/projects/kitto): Kura reads each month's split of the joint account and lists card purchases to review; it never writes to Kitto.
  - [Kairos](/projects/kairos): shows the monthly savings Kura publishes.
  - [Plutus](/projects/plutus): can compare Kura's movements to and from exchanges and brokers with its own CSV imports; the CSV files are still its source.
- `## My role vs. the agents'`: I write the plan and the money rules and audit; agents implement.
- `## Quality and verification`: backend, frontend and end-to-end tests; the migration from Actual matched account balances and September to November savings to the cent; encrypted, verifiable backups.
- `## Status and what's next`: in active development since December 2026; unattended sync still has to prove 14 days in a row; next, moving Plutus off bank CSV files.

- [ ] **Step 5: Write `src/content/case-studies/es/kura.md`**

Same frontmatter shape and numbers, with:

- `title`: "Una sola copia limpia de cada movimiento del banco"
- decisions (title / body / why):
  - "Ni perder ni duplicar" / "Los movimientos se emparejan primero por la referencia del banco y después, con cautela, por importe y fecha. El confirmado sustituye al pendiente." / "Un presupuesto con un movimiento contado dos veces es peor que no tener presupuesto."
  - "Lo que corrijo a mano se queda" / "Cada clasificación guarda si vino de mí, de una regla o del modelo. Ni las reglas ni el modelo pisan mis cambios." / "Una automatización que deshace correcciones se acaba apagando."
  - "Un modelo que puedo explicar" / "Cuenta comercios y palabras en mi propio equipo. Con confianza alta aplica solo y se puede deshacer; en la franja media solo sugiere." / "Los movimientos del banco no son datos para mandar al modelo de otro."
  - "Los demás leen, solo Kura escribe" / "Las apps hermanas reciben contratos versionados de solo lectura, nunca las tablas para escribir." / "Dos escritores sobre el mismo dinero y nadie sabe qué cifra es la buena."
- stats labels: "tests de backend y frontend", "consultas al banco por cuenta y día, como mucho", "apps conectadas con contratos de solo lectura"
- flow: Fuentes (PSD2 · CSV), Conciliar (pendientes · duplicados), Transferencias (cuentas propias), Clasificar (reglas · modelo), Ahorro (EUR · al mes), Contratos (solo lectura)
- headings: `El problema`, `Restricciones`, `Arquitectura`, `Cómo se conecta`, `Mi papel frente al de los agentes`, `Calidad y verificación`, `Estado y siguientes pasos`; same facts, links under `/es/projects/`.

- [ ] **Step 6: Add the cross-links**

`kitto.md` is `format: short`: add a fourth block.

- en: label "Connected", title "Kura reads it, never writes it", body "[Kura](/projects/kura), my finance app, reads each month's split from Kitto through a versioned read-only contract."
- es: label "Conectado", title "Kura lo lee, nunca escribe", body "[Kura](/es/projects/kura), mi app de finanzas, lee de Kitto el reparto de cada mes con un contrato versionado de solo lectura."

If the block body does not render Markdown links, put the same sentence with the link in the Markdown body below the frontmatter and leave the block's body without it.

At the end of the last section of `plutus.md` / `es/plutus.md`:

- en: "[Kura](/projects/kura), my finance app, publishes the bank movements to and from exchanges and brokers. Plutus can compare them with its own CSV imports, which are still its source."
- es: "[Kura](/es/projects/kura), mi app de finanzas, publica los movimientos del banco hacia y desde exchanges y brókers. Plutus puede compararlos con sus importaciones CSV, que siguen siendo su fuente."

At the end of the last section of `kairos.md` / `es/kairos.md`:

- en: "The portfolio view shows the monthly savings that [Kura](/projects/kura) publishes."
- es: "La vista de cartera muestra el ahorro mensual que publica [Kura](/es/projects/kura)."

- [ ] **Step 7: Verify the build**

Run: `npm run verify`
Expected: 0 errors from `astro check`, `dist/` built, `dist/projects/kura/index.html` and `dist/es/projects/kura/index.html` exist.

- [ ] **Step 8: Commit** (when Ibai asks)

`git commit -m "feat: add Kura to the portfolio"`

### Task 2: Product counters and CV PDFs

**Files:**
- Modify: `src/data/site.ts` (lines 72, 88, 258, 274), `src/data/cv.ts` (lines 73, 199), `public/cv/*.pdf`

- [ ] **Step 1: Change every "21" product count to "22"**

Run: `git grep -nE "'21'|21 (products|productos)" src`
Expected afterwards: no matches.

- [ ] **Step 2: Note the current page count of both PDFs, then regenerate them**

Follow the commands in `.claude/skills/publish/SKILL.md` (build, preview, Chrome `--print-to-pdf`).
Expected: same page count as before, and "22" visible in both.

- [ ] **Step 3: Commit** (when Ibai asks)

`git commit -m "chore: count Kura among the products and refresh the CV"`

### Task 3: Final check

- [ ] **Step 1:** Run `npm run verify`. Expected: clean.
- [ ] **Step 2:** Search `dist/` HTML for the owner's bank names, the other person's name (read both from Kura's `PLAN.md` §1; do not write them into this repo), the private terms agreed in chat, internal addresses and ports. Expected: no match introduced by this change (compare with `development` before it if a word already existed).
- [ ] **Step 3:** With `npm run preview`, look at `/`, `/work`, `/projects/kura`, `/projects/kitto` and their `/es/` versions at 1280 px and 375 px, light and dark. Expected: eight featured cards with no hole, logo legible, five diagram nodes, working cross-links.
