# 07 — Content strategy

**Positioning:** the only current article that takes the regulators' red flags and turns each one into data, rule logic and a review question, then follows the alert to the US SAR deadline. Written by engineers who build the systems, without claiming to be a compliance provider.

**Outline:** answer-first definition → what a red flag is (and the four SAR tests) → sources (FATF, FinCEN, alerts, OFAC) → six category tables → rule anatomy with YAML example → data sources → alert to SAR → tuning → changes since 2020 → mistakes → 9 FAQs → dated sources → related → CTA.

**Deliberate choices**
- Thresholds shown as settings, never numbers, so the article cannot be read as advice and stays accurate across exchanges.
- Victim-side red flags (scams) included, because FinCEN's 2023 alert makes it a live issue that competitors skip.
- Travel Rule, sanctions screening and SAR filing covered only as far as red flags need them; depth stays on the service page.

**Maintenance:** re-check the changes table and FinCEN alerts quarterly; update `dateModified` in `data/blogs.ts` when content changes.
