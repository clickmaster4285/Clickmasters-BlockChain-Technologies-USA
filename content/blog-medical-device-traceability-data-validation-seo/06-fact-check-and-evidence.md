# 06 Fact check (sources fetched 16 Dec 2026)

| Claim | Source |
|---|---|
| UDI = mandatory fixed DI + conditional variable PI (lot, serial, expiry, manufacture date, HCT/P code) | 21 CFR 830.3; FDA UDI Basics (content current 17 Aug 2022) |
| UDI issued under FDA or accredited agency system; ISO/IEC 15459 parts; ISO/IEC 646 invariant character set | 21 CFR 830.20 |
| New DI for new version/model and new package | 21 CFR 830.50 |
| Label and package must bear a UDI, exceptions apply | 21 CFR 801.20 |
| GUDID holds DI only plus PI flags | FDA GUDID page (17 Dec 2024) |
| Three accredited issuing agencies: GS1, HIBCC, ICCBBA | FDA Contact an FDA-Accredited Issuing Agency page |
| QMSR effective 2 Feb 2026, incorporates ISO 13485:2016 | FDA QMSR page (2 Feb 2026) |
| 820.10(b): clause 7.5.8 linked to Part 830 UDI; 7.5.9.1 to Part 821 if applicable | 21 CFR 820.10 |
| 820.35: UDI in complaint and servicing records; UDI recorded per device or batch | 21 CFR 820.35 |
| 806.10 report includes UDI/lot/serial and consignees with dates and quantities | 21 CFR 806.10(c) |
| Part 821 applies only to devices meeting criteria and subject to an FDA order | 21 CFR 821.1 |
| Part 11 closed-system controls (a), (b), (c), (e) | 21 CFR 11.10 |
| GS1 check digit; GS1 expiry six-digit date; "00" day = end of month; HIBCC begins with "+" | General issuing-agency format knowledge; described at a general level only, standards not reproduced |

Not claimed: any FDA blockchain requirement, statistics, ClickMasters device clients, legal advice. The worked example is labelled hypothetical with fictional identifiers.

## Update, 29 December 2026

| Claim | Source |
|---|---|
| Life-supporting or life-sustaining devices: clause 7.5.9.2 also applies | 21 CFR 820.10(d) |
| GS1 elements, lengths and the FDA sample UDI | FDA, UDI formats by issuing agency, v1.4 (fda.gov/media/96648) |
| Check digit method | GS1, How to calculate a check digit manually |
| Four EUDAMED modules mandatory from 28 May 2026 | European Commission, EUDAMED overview |
| Vigilance module mandatory use planned for Q2 2028 | European Commission roadmap PDF, 8 December 2026 (marked "Under validation") |
| Day "00" in a UDI date is rejected | AccessGUDID parse_udi API: "'00' not a valid day for GS1 date value in a UDI" |
| Wrong check digit, expiry before manufacture and an absorbed date are parsed without error | AccessGUDID parse_udi API, HTTP 200 for each |
| Day "00" not allowed for regulated healthcare products from 1 January 2025 | GS1 General Specifications, release 26.0, date element strings |
| Prefix 952 is for demonstrations and examples | GS1 company prefix list |
| Label date format; UDI forms and PI content; labeling examination | 21 CFR 801.18, 801.40(b), 820.45(a), eCFR text as of 23 December 2026 |

The script in the article is saved here as udi-check.mjs.txt. Recheck the EUDAMED timeline when the Commission publishes a new one.
