# 07 · Content strategy

Angle: "A restored key is not a restored validator." Recovery = identity + history + exclusivity.

Structure follows the brief's outline, adjusted:
- Architecture and the six kinds of "restore" (table).
- Why two signers are slashable; infrastructure vs validator redundancy; doppelganger is a last check.
- EIP-3076 as the central section: fields table, five conditions, complete vs minimal, pre-import validation, what it does not do.
- Missing or stale history: preference order (recover → floor → escalated last resort).
- 13-step gated workflow in three phases, with the single-active-signer diagram.
- Commands by client and release.
- Migration (clients, hosts, remote signers, drift, rollback).
- Backup checklist, six confused terms, compromised-key note.
- 18-scenario test matrix in three H2s (mobile height limit), each with all seven required fields.
- Monitoring signals; monitoring ≠ DR validation.
- Mistakes, common questions (no FAQPage), ClickMasters fit, CTA, sources.

FAQ: the brief says not to add FAQPage automatically. Google limits FAQ rich results to authoritative government and health sites (since August 2023), so the questions sit under "Common Questions About Validator Recovery", which the template does not treat as an FAQ. No FAQPage is emitted.
