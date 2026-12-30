# Add Kura to the portfolio

Status: approved by Ibai on 2026-12-09.

## Intent

Show Kura, the personal finance app that is the system of record for the owner's bank
movements. It is the project that best joins the payments background (open banking,
idempotent imports, reconciliation, multi-currency) with agent-built software, and it is
the data source of the finance projects already on the site.

## Goals

- Kura is a `featured` project in `fintech-data`, with a short, plain-language page in English and Spanish.
- Every claim traces to the Kura, Kairos, Kitto or Plutus repositories.
- Counters that include it stay consistent across site and CV.

## Non-goals

- Adding Kura to the CV project list.
- Screenshots.
- Changing the cards, diagrams or one-liners of Plutus, Kairos or Kitto. Their case
  studies each gain a short note and a link about the connection with Kura (added on
  2026-12-09 at Ibai's request).

## Privacy (this repository is public)

Never publish the names of the owner's banks, the name of any other person, personal
financial circumstances, amounts, hosts, ports or internal addresses. The shared account is only
"a joint account".

## Approaches

| Approach | Trade-off | Decision |
|---|---|---|
| Featured | Most visible; needs a page in both languages | Chosen |
| Card under "more projects" | Cheaper; sits next to much smaller projects | Rejected |
| One "personal finance" umbrella with Kitto | Tells the integration well; dilutes Kura and forces Plutus and Kairos to move | Rejected |

## Design

- **Order:** 3, before Plutus. Later featured projects shift down by one.
- **Status:** `active`.
- **One-liner (en):** "My bank accounts, pulled automatically and categorised, so I know every month what I earned, spent, invested and saved."
- **One-liner (es):** "Mis cuentas bancarias, sincronizadas y clasificadas solas, para saber cada mes cuánto ingreso, gasto, invierto y ahorro."
- **Fact:** `0` movements typed by hand.
- **Diagram:** flow, bank → reconcile → classify → savings → read-only contracts.
- **Case study:** short format that sells the app, in plain language; no decisions or reasons.
- **Integrations, as they stand:** Kura reads a contract from Kitto; Kairos shows the
  savings Kura publishes; Plutus only compares Kura's data with its CSV imports.
- **Maturity:** not discussed on the page.
- **Logo:** derived from `kura-logo.png` in the Kura repository.
- **Counters:** products 21 → 22 in `site.ts` and `cv.ts`; regenerate both CV PDFs.
- **Home:** with eight featured cards the grid has no wide closing card, which is accepted.

## Before publishing

Run Kura's test suites before quoting a count. Then `npm run verify` and a visual check
of the home page, `/work` and the Kura page in both languages.
