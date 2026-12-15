# Placeholder checklist

Everything below is either invented placeholder content or an assumption I made while you were asleep.
On the live site, placeholders show in amber with an asterisk, and placeholder charts are stamped "Placeholder data".
Replace each one, then remove the `<Ph>` tag, the `placeholder` flag, or the `placeholder: true` line.

When a project page has no placeholders left, also delete `placeholders: true` (and `resultPlaceholder: true` if present) from its frontmatter so the amber banner disappears.

## Before you share the link with anyone

- [ ] **Experience: City of Edmonton and Ledcor** (`src/pages/index.astro`, the `experience` list).
      Role titles and bullet points are guesses based on "capital project coordination" from your old Wix site.
      Replace them with your real titles and achievements, then set `ph: false` for each entry.
- [ ] **Résumé**: put the PDF at `public/Marcus-Woo-Resume.pdf` and set `resumeUrl: '/Marcus-Woo-Resume.pdf'` in `src/site.config.ts`.
      Until then the button says "Request résumé" and opens an email.
- [ ] **Gauge-array page** (`src/content/projects/gauge-array.mdx`): every number is a placeholder (see below).

## Gauge-array pipeline (DRDC), `gauge-array.mdx`

All of this is placeholder. The page structure follows your MEC E 539 paper (question, method, verification, results, limits).

- [ ] Headline result: "about 28 hours → under 2 hours", "within 6 % of reference gauges"
- [ ] Key figures: 24 gauges, 28 h → 1.5 h, within 6 %, within 9 %, 40+ runs
- [ ] "It took about 28 hours per configuration" in the first section
- [ ] Fig. 1 pressure histories: generated from the textbook Friedlander equation, not real data
- [ ] Table 1 gauge errors (G1, G6, G12, G24)
- [ ] Fig. 2 simulated vs reference peak pressure
- [ ] Fig. 3 hours per stage, manual vs automated
- [ ] Results bullets: 28 h, 1.5 h, 40 runs, 6 %, 9 %
- [ ] Limits bullets (first two)
- [ ] The five pipeline stages in "Method" are my best description from what you told me (CFD-to-FEA into LS-DYNA, MATLAB pressure mapping, Python API automation). Check they match what you actually built.
- [ ] Hero image is a generic schematic I drew (`public/images/gauge-array-hero.svg`). Swap in a real figure from the report when released.
- [ ] Add the report PDF to `public/reports/` and add `report:` and `reportLabel:` lines to the frontmatter.
- [ ] Confirm the release covers naming DRDC, the project, the figures and the scripts publicly.

## Intake CFD, `intake-cfd.mdx`

Short-ram (SRI) domain and mesh results are **real**, from `intakeCFD.xlsx` in your Drive. Cold-air (CAI) results in that sheet were a copy of the SRI row, so CAI numbers are placeholders.

- [ ] CAI total pressure loss 131 Pa and static loss 158 Pa (Key figures, Fig. 4)
- [ ] Fig. 5 loss vs mass flow: scaled from one point with an assumed ṁ^1.85 law. Replace with a Fluent flow sweep.
- [ ] "corresponds to roughly 4,700 rpm at wide-open throttle". This is my estimate from displacement and an assumed volumetric efficiency; check it.
- [ ] "What the numbers mean": 83 Pa, 0.09 %, 9 °C, 2.9 %, "thirty to one". These depend on the CAI loss and logged IAT.
- [ ] Dyno: the numbers (270.86 → 282.91 whp, 234.63 → 244.03 lb-ft, 22 June 2024, STD 1.10) are read from your dyno sheet.
      **Assumption:** run 1 was the baseline and run 5 the final calibrated pull. Confirm what changed between the runs.
- [ ] "Sole engineer" role line and "2024 – 2026" dates: confirm.

## Sunroof CFD, `sunroof-cfd.mdx`

All numbers are real, from your MEC E 539 paper and presentation. No placeholders.

- [ ] Teammate spelling: the paper's peer evaluation says "Quinn Tennant", the slides say "Tennent". I used Tennant.
- [ ] The hosted PDF (`public/reports/Woo_Sunroof_CFD_Report.pdf`) is the 4-page paper with the rubric, grade box, student ID and peer evaluation removed.

## Conveyor transmission, `conveyor-transmission.mdx`

All numbers are real, from the MEC E 360 final report. No placeholders.

- [ ] The hosted PDF is pages 1–18 (letter, executive summary, body, references, Appendix A). Appendices B–G were left out to keep it readable; add them back if you want.
- [ ] Note: the report's executive summary swaps Gear 4's safety factors (says 1.1698 contact, 1.3098 bending). The table in the report body says 1.17 bending, 1.31 contact, and the site uses the table.

## Home page

- [ ] "Experimental work" uses two MEC E 403 lab reports (pump testing, vibrations). Numbers are real. I did not post the lab PDFs, to stay clear of academic-integrity rules on graded labs.
- [ ] Headshot is from your old Wix site.
- [ ] "Now" line in the hero: update when the DRDC term ends.
- [ ] Availability line in `src/site.config.ts`.
- [ ] Skills list: check it matches your résumé.

## Domain

- [ ] When you buy a domain, change `site:` in `astro.config.mjs` to it (used for link previews), and connect it in Cloudflare Pages under Custom domains.
