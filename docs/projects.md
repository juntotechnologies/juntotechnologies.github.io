# Projects

`data/projects.json` lists every project on the hub. The table below comes from that file. Run `npm run build` to refresh it.

<!-- gen:projects -->
| Project | Tier | Kind | Status | Primary link | Tab |
| --- | --- | --- | --- | --- | --- |
| ChemInventory | featured | Product | Live | https://cheminventory.co/ | first-party |
| Bench Bridge | featured | Concept | Sample data | https://bench-bridge.juntotechnologies.com/ | first-party |
| Flexscope | featured | Concept | Blueprint | https://flexscope.juntotechnologies.com/ | first-party |
| OptoLab | featured | Concept | Prototype | https://optolab.juntotechnologies.com/ | first-party |
| dcurves | more | Python package | Apache-2.0 license | https://github.com/MSKCC-Epi-Bio/dcurves | external |
| bioeq | more | Python package | MITNC-1.0 license | https://github.com/juntotechnologies/bioeq | external |
| hct-equity | more | Research code | Exploratory | https://github.com/juntotechnologies/hct-equity | external |
<!-- /gen -->

## Tiers

| Tier | Shown as | Fields it needs |
| --- | --- | --- |
| `featured` | A panel: the project's own picture first, then a one-line summary, the buttons and a note | `look`, `preview`, `clip`, `capture`, `backlink`, `note` |
| `more` | A tile in "Code on GitHub" with its picture | `illustration` |
| `more` with `lead` | The large entry at the top of "Code on GitHub" | `illustration`, `note` |

The `illustration` field has a `kind`: `decision-curve`, `equivalence` or `calibration`. `data/schema/projects.schema.json` holds the fields of each kind. `links.learn` is an optional text link that sits in the caption of the picture.

Optional fields: `live` shows a pulsing dot in the status chip. `flow` shows the steps strip. `instruments` shows nothing on the page. It keeps the list that `npm run check:upstream` compares with the Bench Bridge repository.

A panel holds no fact list. The picture and the clip carry the detail. Keep the summary to one short sentence.

A featured project has a `stage`. `in-use` puts it in the "In use" card, with no tab. `concept` gives it a tab in the "Concepts" card. ChemInventory is the only project in use.

## Rules for the public site

- Name no prospect and no customer. A public case study may name a customer only with consent.
- State no price.
- Make no claim of Part 11 compliance.
- Say what each project is. ChemInventory is live. Bench Bridge is a concept with a demo, sample data and a mock LIMS. Flexscope and OptoLab are concepts.
- Each clinical concept says "Concept. Not a medical device. Not for patient care." Make no accuracy claim and no diagnostic claim.
- Write "GitHub" for Bench Bridge, never "open source". The repository has no license, so "open source" is wrong.
- Use "open source" only for a project that has an open license. The evidence rows below name each license.
- State no star count. State a download count only for dcurves, from `data/downloads.json`, with its source and date.
- Check each claim against the project's own repository before you publish it.

## Evidence

Each row names a claim in `data/projects.json` and the file that supports it. Checked on 2026-10-27.

| Claim location | Evidence |
| --- | --- |
| `cheminventory` note: demo resets | The banner on `demo.cheminventory.co`. |
| `cheminventory` look | `app/color-palette.css` in `chem-inventory-site`. `npm run check:upstream` compares it. |
| `cheminventory` summary | `cheminventory.co`: chemical inventory for labs. |
| `cheminventory` and `bench-bridge` clips | `npm run clips` records the live demo URL in `capture.url`, with the scene in `clip.scene`. Each clip shows sample data only. The Bench Bridge clip shows the demo run, not an instrument. |
| `bench-bridge` instruments | `shared/data/devices.json` in `bench-bridge`. `npm run check:upstream` compares it. |
| `bench-bridge` look | `design/tokens.json` in `bench-bridge`. `npm run check:upstream` compares it. |
| `bench-bridge` summary | `README.md` in `bench-bridge`: one reading becomes a sample result in the LIMS and a use entry in the controlled-substance ledger. Both are mock in the demo. |
| `bench-bridge` note | The live demo. It runs with sample data and a mock LIMS, and no real instrument is connected. The bridge kit drawings are concept drawings. |
| `bench-bridge` steps strip | The pipeline strip in the live demo shows Capture, Parse, Normalize, Map and Deliver. The strip on the hub shows the first, second and last step. |
| `flexscope` summary and note | `README.md` in `flexscope-blueprint`: cheap single-use flexible scope, video by USB to a phone, concept only, not a medical device, not for patient use. |
| `flexscope` links | `gh api repos/juntotechnologies/flexscope-blueprint`: the repository has no license, so the link says "GitHub". |
| `flexscope` look | `site/tokens.css` in `flexscope-blueprint`. |
| `optolab` summary, status and note | `readme.md` in `juntotechnologies/OptoLab`: iPhone macro images, assessments to inspect and question, hackathon prototype, not clinically validated. |
| `optolab` links | `gh api repos/juntotechnologies/OptoLab`: the repository has no license, so the link says "GitHub". |
| `optolab` clip | The landing page `optolab-site`. It shows a recording of the app screen only, with no face and no badge. |
| `dcurves` description and license | `gh api repos/MSKCC-Epi-Bio/dcurves`: Python package for decision curve analysis, Apache-2.0 license. The PyPI page lists the same license. |
| `dcurves` summary | Its README: decision curve analysis, net benefit, binary and survival outcomes. `dcurves/plot_graphs.py` plots net benefit against the threshold probability, with the reference lines "all" and "none". |
| `dcurves` documentation link | `https://mskcc-epi-bio.github.io/dcurves/` answers with HTTP 200. |
| `dcurves` DCA website link | `https://mskcc-epi-bio.github.io/decisioncurveanalysis/` answers with HTTP 200 and the title "DCA: Homepage". The repository `MSKCC-Epi-Bio/decisioncurveanalysis` lists `decisioncurveanalysis.org` as its homepage, and that address redirects with HTTP 301 to the Pages address. Shaun is the top contributor of the repository (`gh api repos/MSKCC-Epi-Bio/decisioncurveanalysis/contributors`). |
| `dcurves` download count | `data/downloads.json`. The count is the total on the pepy.tech badge for the dcurves package on PyPI. The card shows it rounded down to the thousand, with the source and the date. The monthly workflow `.github/workflows/refresh-downloads.yml` refreshes it. `npm run downloads` still works by hand. |
| `dcurves` note | Shaun is the top contributor of the repository, and his biography on the hub says he created it. The repository sits in the `MSKCC-Epi-Bio` organization. |
| `dcurves` illustration | Sample curves from a calibrated model with normal scores (`prevalence` 0.2, `separation` 1.5). The maths is in `assets/js/decision-curve.js`. The values are not data. The page labels the picture "Illustration only. Not real data." |
| `bioeq` | Repository `bioeq`. See its license file. Modules `crossover2x2`, `parallel` and `replicate_crossover`. |
| `bioeq` illustration | `crossover2x2.py` and `parallel.py` compare the 90% confidence interval with the 80-125% limits. The drawing shows invented numbers. The page labels it "Illustration only. Not real data." |
| `hct-equity` | Repository `hct-equity`. See its license file. Its README says the work is exploratory, not peer reviewed, and uses synthetic Kaggle data. |
| `hct-equity` illustration | Its README and `figures/fairness_calibration_by_group.png` show calibration by group. The drawing shows invented curves and no race group name. The page labels it "Illustration only. Not real data." |

## Left out on purpose

| Item | Reason |
| --- | --- |
| `ClinPharmStats` | Its site does not link to Junto. Shaun decides. |
| A client site | Consent to list it is unknown. |
| Forks, tools and private code | They are not Junto products. |

## Checks

| Command | What it checks |
| --- | --- |
| `npm run check` | Lint, tests and generated files. It needs no network. |
| `npm run check:upstream` | The hub colors and instrument names against each project's own source. |
| `npm run check:links` | That each link in the data answers with a success code. |
