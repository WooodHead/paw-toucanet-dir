import type { GuideArticle } from "../../lib/guides";

const article: GuideArticle = {
  slug: "open-source-pet-business-ops-audit-2026",
  locale: "en",
  title: "2026 Open-Source Pet Business Operations Software Audit",
  metaTitle: "2026 Open-Source Pet Business Ops Audit: 17 Clean-SPDX Repos",
  metaDescription:
    "Audit 27 open-source repositories (401,637 GitHub stars) for non-clinical pet grooming, daycare, boarding, and sitting ops: 17 surviving clean-SPDX paired repos (153,054 stars), 3 media-skipped repos, and 7 excluded clinical, stale, or NOASSERTION repos.",
  kicker: "License & Scope Audit",
  publishedDate: "2026-12-25",
  readMinutes: 14,
  summary:
    "Open-source business software offers $0 license fees for pet grooming salons, mobile vans, dog daycares, boarding kennels, and pet sitting teams—yet not every popular repository fits a non-clinical pet business or passes basic license hygiene. On 2026-12-25, PawToucanet audited 27 candidate repositories totaling 401,637 GitHub stars. Exactly 17 non-archived, clean-SPDX repositories with paired local logo and preview media survive in the live visual catalog (153,054 total GitHub stars). Another 3 clean-SPDX repositories (95,214 stars) were omitted solely due to missing automated media pairs, and 7 repositories (153,369 stars) were excluded for custom NOASSERTION licensing, stale maintenance, or clinical/medical EHR scope. Informational software pricing reference only. Not veterinary medical advice, animal vaccination or health certification, kennel licensing or zoning legal advice, boarding liability waiver legal advice, insurance underwriting, or PCI-DSS sign-off.",
  sections: [
    {
      id: "audit-scope-and-disclaimer",
      heading: "1. Audit Methodology, Non-Clinical Boundary, and Mandatory Disclaimer",
      paragraphs: [
        "Informational software pricing reference only. Not veterinary medical advice, animal vaccination or health certification, kennel licensing or zoning legal advice, boarding liability waiver legal advice, insurance underwriting, or PCI-DSS sign-off. License notes below summarize GitHub SPDX identifiers captured on 2026-12-25 and do not constitute formal legal advice on copyleft obligations or commercial redistribution.",
        "Every repository reviewed in this audit was evaluated against four strict operational gates tailored to non-clinical pet businesses inside PawToucanet (131 total catalog entries: 37 commercial, 20 freemium, 17 surviving open-source, and 57 quote-only live platforms). First, the repository could not be archived and had to show active recent commits. Second, it had to expose a standard SPDX license identifier (MIT, Apache-2.0, GPL-3.0, or AGPL-3.0) rather than NOASSERTION or a mixed custom commercial license. Third, its workflow had to sit strictly outside veterinary clinical care, medical diagnostics, vaccination certification, or human/animal electronic health records. Fourth, to appear in the visual PawToucanet directory alongside commercial tools, automated local capture needed a paired logo and preview asset.",
        "Separating those four gates prevents a common mistake made in generic open-source roundups: conflating license failures with capture failures, or bundling human medical EHR software into a grooming and daycare guide. Out of 27 audited candidates (401,637 GitHub stars total), 17 surviving clean-SPDX paired repos (153,054 stars) enter the live catalog, 3 clean-SPDX repos (95,214 stars) were media-skipped solely because automated capture lacked a paired logo and preview, and 7 repos (153,369 stars) were deliberately excluded for scope, staleness, or NOASSERTION licensing.",
        "Special scope rule for sheltermanager/asm3: Animal Shelter Manager (asm3, GPL-3.0, 152 stars) is included in the 17 surviving catalog entries strictly for non-clinical intake logging, kennel cage tracking, and adoption administration. Operators adopting asm3 under PawToucanet guidelines MUST disable its medical and vaccination modules and never present software logs as veterinary certification or licensed health clearance.",
      ],
      bullets: [
        "Total audited candidate pool: 27 repositories, 401,637 GitHub stars (verified snapshot 2026-12-25).",
        "Surviving live catalog entries: 17 clean-SPDX non-archived repos, 153,054 GitHub stars, modeled at $0 software license.",
        "Media-skipped clean-SPDX repos: 3 repos (95,214 stars) — valid licenses and active commits, omitted only from visual catalog due to missing paired local media.",
        "Excluded repos: 7 repos (153,369 stars) — 5 NOASSERTION/custom licenses (139,278 stars), 1 stale repo (crater-invoice-inc/crater, 8,366 stars), and 1 clinical EHR repo (openemr/openemr, 5,725 stars).",
      ],
    },
    {
      id: "catalog-distribution-and-spdx",
      heading: "2. SPDX License Distribution Across the 17 Surviving Repositories",
      paragraphs: [
        "License clarity matters differently depending on how a pet business uses software. An independent grooming salon or boarding kennel running an app internally on a private server generally faces fewer redistribution triggers than a multi-location franchise modifying source code or a vendor embedding the project into a paid client-facing platform. Even for internal self-hosting, strong network copyleft (AGPL-3.0) warrants knowing whether you customize application code exposed to pet owners booking online.",
        "Across the 17 surviving clean-SPDX paired repositories (153,054 stars), AGPL-3.0 leads both by repo count and by star weight: 9 repositories totaling 107,534 stars (70.3% of surviving stars), led by listmonk, docmost, docuseal, and snipe-it. Permissive MIT accounts for 3 repositories totaling 33,687 stars (22.0%), anchored by laravel-crm, InvenTree, and SolidInvoice. GPL-3.0 accounts for 4 repositories totaling 5,916 stars (3.9%): easyappointments, librebooking, seatsurfing, and asm3. Apache-2.0 accounts for 1 repository totaling 5,917 stars (3.9%): killbill.",
        "Read plainly (again, informational summary only, not legal advice): MIT and Apache-2.0 generally permit commercial use, modification, and internal deployment with minimal conditions beyond preserving copyright notices and license text. GPL-3.0 requires disclosing modified source code when distributing binaries or modified software, whereas AGPL-3.0 extends that source-availability obligation to users interacting with modified software over a network. If your salon deploys unmodified Docker images strictly for internal workflows, compliance is usually straightforward—but any custom fork offered as a branded client SaaS portal should be reviewed by qualified legal counsel first.",
        "All 17 surviving repositories showed commits between 2026-11-27 and 2026-12-25, meaning 16 of 17 saw pushes within the final 8 days before the audit snapshot and the oldest push (classroombookings) was still less than one month old.",
      ],
      table: {
        caption: "Table 1. 2026 Open-Source Audit Funnel and SPDX License Breakdown (27 Repos, 401,637 Stars)",
        headers: ["Audit Bucket / SPDX License", "Repo Count", "Total GitHub Stars", "Share of Surviving Stars", "Representative Repositories"],
        rows: [
          ["Surviving: AGPL-3.0", "9", "107,534", "70.3%", "listmonk, docmost, docuseal, snipe-it, homebox, zammad, plunk, freescout, classroombookings"],
          ["Surviving: MIT", "3", "33,687", "22.0%", "laravel-crm, InvenTree, SolidInvoice"],
          ["Surviving: Apache-2.0", "1", "5,917", "3.9%", "killbill"],
          ["Surviving: GPL-3.0", "4", "5,916", "3.9%", "easyappointments, librebooking, seatsurfing, asm3*"],
          ["Subtotal: Surviving Visual Catalog", "17", "153,054", "100.0%", "Non-archived, clean SPDX, paired local logo + preview"],
          ["Media-Skipped (Clean SPDX)", "3", "95,214", "Excluded from visual set", "calcom/cal.diy, frappe/erpnext, alfio-event/alf.io"],
          ["Excluded (NOASSERTION / Stale / Clinical)", "7", "153,369", "Excluded from audit set", "5 NOASSERTION repos, crater-invoice-inc/crater, openemr/openemr"],
          ["Grand Total Audited", "27", "401,637", "Not applicable", "Snapshot verified 2026-12-25"],
        ],
      },
      bullets: [
        "*asm3 (sheltermanager/asm3) is retained strictly for non-clinical intake, kennel tracking, and adoption; disable medical and vaccination modules.",
        "Zero-dollar ($0) modeled software license applies to surviving clean-SPDX tools; hosting, backup, SMTP, SMS, and engineering hours are separate.",
        "Shares of surviving stars are rounded to one decimal place (70.3% + 22.0% + 3.9% + 3.9% = 100.1% due to rounding).",
      ],
    },
    {
      id: "complete-17-surviving-matrix",
      heading: "3. Complete Matrix of the 17 Surviving Clean-SPDX Repositories",
      paragraphs: [
        "Every single surviving repository inside the PawToucanet oss-pet-ops category appears in Table 2 with its exact GitHub slug, star count, SPDX license, last push date, and approved non-clinical pet business role. None of these tools is a drop-in clone of Gingr, MoeGo, or Time To Pet; rather, they cover the core back-office modules that make up 40% to 70% of a typical commercial software stack—waivers, appointment scheduling, room or run booking, CRM, customer support, asset/van tracking, retail supply inventory, SOP wikis, email campaigns, invoicing, and non-clinical shelter tracking.",
        "Note the breadth of push recency: 8 repositories (listmonk, snipe-it, InvenTree, plunk, freescout, SolidInvoice, librebooking, seatsurfing) received pushes on 2026-12-25 itself, plus 3 on 2026-12-24 (docmost, killbill, asm3), 1 on 2026-12-23 (zammad), 3 on 2026-12-21 (laravel-crm, docuseal, easyappointments), 1 on 2026-12-17 (homebox), and 1 on 2026-11-27 (classroombookings).",
      ],
      table: {
        caption: "Table 2. All 17 Surviving Clean-SPDX Repositories in PawToucanet (Ordered by Stars)",
        headers: ["Project", "GitHub Repository", "Stars", "SPDX License", "Last Push", "Approved Non-Clinical Pet Ops Role"],
        rows: [
          ["listmonk", "knadh/listmonk", "24,845", "AGPL-3.0", "2026-12-25", "Self-hosted newsletter & pickup campaign mailer"],
          ["laravel-crm", "krayin/laravel-crm", "24,424", "MIT", "2026-12-21", "Client CRM, corporate accounts & lead follow-up"],
          ["docmost", "docmost/docmost", "22,740", "AGPL-3.0", "2026-12-24", "Grooming SOP wiki, kennel checklists & onboarding docs"],
          ["docuseal", "docusealco/docuseal", "19,410", "AGPL-3.0", "2026-12-21", "Digital liability waivers & e-signature intake forms"],
          ["snipe-it", "grokability/snipe-it", "15,426", "AGPL-3.0", "2026-12-25", "Van fleet, clippers, dryers, tablets & key asset tags"],
          ["InvenTree", "inventree/InvenTree", "8,257", "MIT", "2026-12-25", "Shampoo, retail treats, leashes & spare parts stock"],
          ["homebox", "sysadminsmedia/homebox", "8,222", "AGPL-3.0", "2026-12-17", "Lightweight equipment inventory for solo/small shops"],
          ["zammad", "zammad/zammad", "6,230", "AGPL-3.0", "2026-12-23", "Multi-channel customer support & issue ticketing"],
          ["killbill", "killbill/killbill", "5,917", "Apache-2.0", "2026-12-24", "Recurring membership & daycare pass billing engine"],
          ["plunk", "useplunk/plunk", "5,690", "AGPL-3.0", "2026-12-25", "Transactional booking confirmations & email automation"],
          ["freescout", "freescout-help-desk/freescout", "4,744", "AGPL-3.0", "2026-12-25", "Lightweight shared front-desk inbox & help desk"],
          ["easyappointments", "alextselegidis/easyappointments", "4,567", "GPL-3.0", "2026-12-21", "Grooming slots, baths & meet-and-greet scheduling"],
          ["SolidInvoice", "SolidInvoice/SolidInvoice", "1,006", "MIT", "2026-12-25", "Quotes, invoices & simple billing for pet agencies"],
          ["librebooking", "LibreBooking/librebooking", "873", "GPL-3.0", "2026-12-25", "Resource booking for suites, crates, yards & tables"],
          ["seatsurfing", "seatsurfing/seatsurfing", "324", "GPL-3.0", "2026-12-25", "Daily daycare spot or desk/table capacity reservations"],
          ["classroombookings", "classroombookings/classroombookings", "227", "AGPL-3.0", "2026-11-27", "Room, play yard & training area timetable reservations"],
          ["asm3", "sheltermanager/asm3", "152", "GPL-3.0", "2026-12-24", "Non-clinical intake, kennel tracking & adoption ONLY (disable medical/vaccination modules)"],
        ],
      },
    },
    {
      id: "role-by-role-deployment-map",
      heading: "4. Mapping Surviving Repos to Day-to-Day Pet Business Workflows",
      paragraphs: [
        "Most commercial pet grooming, boarding, and sitting apps bundle scheduling, waivers, messaging, billing, and equipment logs behind rising monthly tiers. Rather than trying to rebuild a single monolith, an open-source adoption strategy works best when a shop selects one or two clean-SPDX tools targeting its biggest recurring SaaS bill.",
        "Booking and physical space management split across four active tools. easyappointments (GPL-3.0, 4,567 stars) handles straightforward time-slot appointments—ideal for grooming baths, nail trims, or dog-walking meet-and-greets. librebooking (GPL-3.0, 873 stars) maps shared resources such as boarding suites, grooming tables, drying stations, or mobile van shifts onto calendars. seatsurfing (GPL-3.0, 324 stars) fits simple daily spot reservations for dog daycare caps, while classroombookings (AGPL-3.0, 227 stars) works well for blocking out training rooms, play yards, or indoor enrichment spaces on a weekly timetable.",
        "Digital waivers and communications deliver some of the fastest commercial license savings. docuseal (AGPL-3.0, 19,410 stars) lets salons and kennels collect mobile-signed PDF intake forms and liability releases without per-submission overage fees—remembering that the underlying waiver text still needs local legal review. listmonk (AGPL-3.0, 24,845 stars) handles bulk holiday-boarding notices and promotional newsletters, while plunk (AGPL-3.0, 5,690 stars) covers event-triggered transactional emails. On the front desk, teams choosing between a simple shared email inbox and full multi-channel ticketing can pick freescout (AGPL-3.0, 4,744 stars) or zammad (AGPL-3.0, 6,230 stars), alongside laravel-crm (MIT, 24,424 stars) for commercial referral tracking and repeat-client pipelines.",
        "Physical assets, retail shelves, internal manuals, and billing fill out the remaining operational roles. snipe-it (AGPL-3.0, 15,426 stars) tracks mobile van gear, clippers, high-velocity dryers, iPads, and lockboxes across employees; smaller solo studios that find snipe-it heavy can choose homebox (AGPL-3.0, 8,222 stars). For retail bags of treats, grooming shampoos, and consumable stock counts, InvenTree (MIT, 8,257 stars) gives SKU-level control. Standard operating procedures—closing checklists, drying safety steps, and front-desk scripts—live cleanly inside docmost (AGPL-3.0, 22,740 stars). Invoicing teams pick between SolidInvoice (MIT, 1,006 stars) for lightweight quotes and invoices or killbill (Apache-2.0, 5,917 stars) when building recurring daycare memberships and subscription billing. Finally, asm3 (GPL-3.0, 152 stars) serves strictly non-clinical kennel intake, cage occupancy, and adoption workflows—with all medical and vaccination modules turned off.",
      ],
      bullets: [
        "Fastest quick win for multi-location salons: self-host docuseal to eliminate per-waiver overage pricing while having an attorney approve the PDF text.",
        "Easiest mobile-van replacement: snipe-it self-hosted ($0 license) vs Snipe-IT Hosted ($33.33/mo annual effective / $39.99 monthly).",
        "Avoid mixing operational tools with clinical EHR workflows: never store regulated veterinary diagnosis or certified vaccination paperwork inside uncertified self-hosted tools.",
      ],
    },
    {
      id: "media-skipped-and-excluded-repos",
      heading: "5. Why 3 Clean-SPDX Repos Were Media-Skipped and 7 Repos Were Excluded",
      paragraphs: [
        "Auditing transparently means reporting what was left out and why—never hiding exclusions to inflate catalog totals. Ten additional repositories (248,583 combined stars) were reviewed alongside the 17 catalog survivors, and they fall into two completely separate buckets that readers must not confuse.",
        "First, 3 repositories with valid clean SPDX licenses and active 2026 commits—totaling 95,214 GitHub stars—were skipped from the visual PawToucanet directory strictly because automated local media capture did not produce a paired logo and preview screenshot. They are calcom/cal.diy (51,090 stars, MIT, last push 2026-12-25), frappe/erpnext (42,484 stars, GPL-3.0, last push 2026-12-25), and alfio-event/alf.io (1,640 stars, GPL-3.0, last push 2026-12-15). Their omission says nothing negative about their code quality or licensing; in fact, teams evaluating open-source scheduling (cal.diy) or full ERP operations (erpnext) can inspect them independently outside our visual cards.",
        "Second, 7 repositories totaling 153,369 GitHub stars failed either licensing, maintenance, or non-clinical scope checks and are intentionally excluded from PawToucanet. Five widely known projects—twentyhq/twenty (62,711 stars), chatwoot/chatwoot (41,921 stars), formbricks/formbricks (13,445 stars), invoiceninja/invoiceninja (10,790 stars), and akaunting/akaunting (10,411 stars), representing 139,278 combined stars—returned NOASSERTION from license checks because of custom, source-available, or mixed enterprise licensing terms rather than a clean standard SPDX grant. One invoicing project, crater-invoice-inc/crater (8,366 stars, AGPL-3.0), was excluded for stale maintenance with its last push recorded on 2024-08-10—more than 28 months before the 2026-12-25 audit date.",
        "Finally, openemr/openemr (5,725 stars, GPL-3.0, last push 2026-12-25) is an active, properly licensed project that was explicitly excluded on scope. OpenEMR is a clinical electronic health record (EHR) and medical practice management platform built for licensed healthcare clinics, prescriptions, diagnoses, and regulated patient charts. Putting clinical EHR software into a grooming, daycare, boarding, and pet sitting directory would blur legal boundaries and imply veterinary or clinical workflows that PawToucanet strictly refuses to list.",
      ],
      table: {
        caption: "Table 3. 3 Media-Skipped Clean-SPDX Repositories (95,214 Stars — Omitted Only for Missing Local Media Pair)",
        headers: ["GitHub Repository", "Stars", "SPDX License", "Last Push", "Reason Outside Visual Catalog"],
        rows: [
          ["calcom/cal.diy", "51,090", "MIT", "2026-12-25", "Automated local capture lacked paired logo + preview (clean SPDX, active)"],
          ["frappe/erpnext", "42,484", "GPL-3.0", "2026-12-25", "Automated local capture lacked paired logo + preview (clean SPDX, active)"],
          ["alfio-event/alf.io", "1,640", "GPL-3.0", "2026-12-15", "Automated local capture lacked paired logo + preview (clean SPDX, active)"],
        ],
      },
    },
    {
      id: "excluded-seven-breakdown",
      heading: "6. Detailed Register of the 7 Excluded Repositories",
      paragraphs: [
        "Table 4 logs all 7 excluded repositories verbatim so engineering leads and buyers know immediately why famous open-source brands appear missing from PawToucanet. Notice how NOASSERTION exclusions alone represent 139,278 stars—90.8% of excluded star weight. That does not mean those 5 projects are illegal or unsafe to evaluate for your business; it means a buyer must manually read their custom LICENSE files, enterprise folder exceptions, or commercial resale restrictions rather than assuming standard MIT, Apache-2.0, GPL-3.0, or AGPL-3.0 terms.",
        "For stale projects like crater-invoice-inc/crater (last push 2024-08-10), the operational risk is security patching: self-hosted invoicing apps sit on the public internet handling client names, addresses, and payment links, so unmaintained PHP/framework dependencies expose small businesses quickly. For openemr/openemr, the exclusion is permanent regardless of commit activity because PawToucanet serves strictly non-clinical pet services.",
      ],
      table: {
        caption: "Table 4. 7 Excluded Repositories Audited on 2026-12-25 (153,369 Combined Stars)",
        headers: ["GitHub Repository", "Stars", "Detected License", "Last Push", "Exclusion Reason"],
        rows: [
          ["twentyhq/twenty", "62,711", "NOASSERTION", "2026-12-25", "Missing standard SPDX (NOASSERTION / custom license terms)"],
          ["chatwoot/chatwoot", "41,921", "NOASSERTION", "2026-12-25", "Missing standard SPDX (NOASSERTION / custom license terms)"],
          ["formbricks/formbricks", "13,445", "NOASSERTION", "2026-12-25", "Missing standard SPDX (NOASSERTION / custom license terms)"],
          ["invoiceninja/invoiceninja", "10,790", "NOASSERTION", "2026-12-25", "Missing standard SPDX (NOASSERTION / custom license terms)"],
          ["akaunting/akaunting", "10,411", "NOASSERTION", "2026-12-18", "Missing standard SPDX (NOASSERTION / custom license terms)"],
          ["crater-invoice-inc/crater", "8,366", "AGPL-3.0", "2024-08-10", "Stale maintenance (last push 2024-08-10)"],
          ["openemr/openemr", "5,725", "GPL-3.0", "2026-12-25", "Clinical/medical EHR — outside non-clinical pet services scope"],
        ],
      },
    },
    {
      id: "total-cost-of-self-hosting",
      heading: "7. Commercial SaaS vs $0-License Self-Hosted Economics",
      paragraphs: [
        "Software license fees of $0 never equal zero total cost of ownership. Table 5 pairs six verified commercial SaaS rate cards from PawToucanet against clean-SPDX open-source equivalents—including the direct commercial/OSS pair Snipe-IT Hosted ($33.33/mo effective annual, $39.99/mo monthly) versus self-hosted snipe-it (AGPL-3.0, $0 license)—plus optional scheduling and asset comparisons. Notice that a 5-person pet business replacing PandaDoc Starter (1 seat, $19/mo annual), Brevo Starter ($8.08/mo eff.), Help Scout Standard (1 seat, $25/mo annual), Sortly Advanced ($24/mo annual), Notion Plus (2 seats, $20/mo), and Xero Early ($27/mo) eliminates $123.08/mo ($1,476.96/yr) in SaaS license spend—yet only achieves net savings if hosting, backups, TLS renewals, SMTP delivery, and maintenance hours stay below that threshold.",
        "Rather than fabricating arbitrary server quotes, budget carefully for five real self-hosting cost lines: cloud or VPS compute and storage, automated encrypted off-site backups (tested for restore), transactional SMTP relay and SMS gateway fees (critical so reminders do not land in spam), security patching and monitoring hours, and PCI-DSS scope discipline (never self-host raw credit-card storage; hand payments to hosted gateways). For a solo groomer earning revenue at the grooming table, paying $29 to $69/mo for turnkey SaaS usually beats spending four weekend hours debugging Docker containers. For a multi-van fleet or 4-location boarding group with an internal IT lead or reliable agency retainer, consolidating waivers, assets, SOP wikis, email lists, and front-desk tickets onto clean-SPDX tools yields durable savings, data ownership, and freedom from sudden per-seat hikes.",
        "Note on accounting: SolidInvoice and killbill cover quotes, invoices, and recurring billing workflows—not full jurisdictional payroll or tax filing sign-off. Treat self-hosted invoicing exports as inputs for your accountant or bookkeeper, not a substitute for regulated tax software.",
      ],
      table: {
        caption: "Table 5. Verified 2026 Commercial SaaS License Cost vs Clean-SPDX $0-License Counterparts",
        headers: ["Operational Function", "Verified Commercial SaaS", "Commercial Rate (Ann. Eff. / Mo.)", "Clean-SPDX OSS Counterpart", "OSS License Fee", "Key Self-Hosting Trade-Off"],
        rows: [
          ["Asset & van gear tracking", "Snipe-IT Hosted", "$33.33 / mo ($39.99 mo)", "snipe-it (AGPL-3.0)", "$0", "Direct parity; requires backups & PHP/DB updates"],
          ["Digital waivers & e-sign", "PandaDoc Starter (1 seat)", "$19.00 / mo ($35 mo)", "docuseal (AGPL-3.0)", "$0", "No per-doc caps; attorney must still review waiver text"],
          ["Newsletters & email blasts", "Brevo Starter", "$8.08 / mo ($9 mo)", "listmonk (AGPL-3.0)", "$0", "Must pay external SMTP relay & monitor deliverability"],
          ["Shared support inbox", "Help Scout Standard (1 seat)", "$25.00 / mo ($30 mo)", "freescout (AGPL-3.0)", "$0", "Low server load; configure IMAP/SMTP & spam filters"],
          ["Supply & treat inventory", "Sortly Advanced", "$24.00 / mo ($49 mo)", "InvenTree (MIT)", "$0", "Stronger SKU/parts model; steeper initial setup"],
          ["Grooming SOP wiki", "Notion Plus (2 seats)", "$20.00 / mo", "docmost (AGPL-3.0)", "$0", "Full data ownership; self-manage upgrades & search"],
          ["Invoicing & billing", "Xero Early", "$27.00 / mo", "SolidInvoice (MIT)", "$0", "Simple quotes/invoices; no full tax/payroll filing"],
          ["Appointment booking", "Cal.com Teams (1 seat)", "$12.00 / mo", "easyappointments (GPL-3.0)", "$0", "Flexible slots; verify SMS & payment connector needs"],
        ],
      },
      bullets: [
        "Sum of the 6-module commercial bundle discussed in text (PandaDoc + Brevo + Help Scout + Sortly + Notion ×2 + Xero Early) = $123.08/mo ($1,476.96/yr) in software licenses alone.",
        "Always check hosting region, TLS certificate expiry, off-site backup tests, and role-based access before putting client contact records on a self-hosted server.",
        "Hybrid stacks—keeping commercial pet booking + hosted payment checkout while self-hosting docuseal, docmost, and snipe-it—deliver the best risk-reward for most growing teams.",
      ],
    },
  ],
  faqs: [
    {
      q: "Why does PawToucanet list 17 open-source repos instead of all 27 audited repos?",
      a: "Out of 27 audited repositories (401,637 stars), 17 are non-archived, clean-SPDX repositories with paired local logo and preview assets (153,054 stars). Another 3 clean-SPDX repos (95,214 stars) were omitted solely because automated local media capture lacked a paired logo and preview, and 7 repos (153,369 stars) were excluded for NOASSERTION/custom licensing, stale maintenance, or clinical/medical EHR scope.",
    },
    {
      q: "Why was openemr/openemr excluded even though it is active and uses GPL-3.0?",
      a: "openemr/openemr (5,725 stars, GPL-3.0, last push 2026-12-25) is a clinical electronic health record (EHR) platform designed for regulated medical clinics, diagnoses, and health charts. PawToucanet strictly covers non-clinical pet grooming, mobile van, daycare, boarding, and pet sitting operations, so clinical EHR software falls outside directory scope.",
    },
    {
      q: "How can sheltermanager/asm3 be included if veterinary software is excluded?",
      a: "asm3 (GPL-3.0, 152 stars, last push 2026-12-24) is listed strictly for non-clinical intake logging, kennel cage tracking, and adoption administration. PawToucanet requires operators to disable asm3 medical and vaccination modules and never treat its entries as veterinary certification or clinical advice.",
    },
    {
      q: "Why were calcom/cal.diy, frappe/erpnext, and alfio-event/alf.io omitted from the visual catalog?",
      a: "All three passed license and activity checks—calcom/cal.diy (51,090 stars, MIT, 2026-12-25), frappe/erpnext (42,484 stars, GPL-3.0, 2026-12-25), and alfio-event/alf.io (1,640 stars, GPL-3.0, 2026-12-15)—and were skipped solely because automated local media capture did not produce a paired logo and preview asset.",
    },
    {
      q: "What does NOASSERTION mean for twentyhq/twenty, chatwoot/chatwoot, and the other 3 repos?",
      a: "NOASSERTION indicates GitHub license detection did not confirm a single standard SPDX license—typically because of custom enterprise folders, source-available clauses, or mixed licensing terms. Those 5 repos (139,278 combined stars) are excluded from the clean-SPDX list so buyers do not assume MIT, Apache-2.0, GPL-3.0, or AGPL-3.0 terms without manually reading each LICENSE file.",
    },
    {
      q: "Why was crater-invoice-inc/crater excluded despite using AGPL-3.0?",
      a: "crater-invoice-inc/crater (8,366 stars, AGPL-3.0) recorded its last push on 2024-08-10—over two years before the 2026-12-25 audit date. Internet-facing billing and invoicing systems require ongoing security patches, so stale repositories are excluded from recommendations.",
    },
    {
      q: "Is AGPL-3.0 safe for a pet grooming salon or dog daycare to self-host internally?",
      a: "AGPL-3.0 is a recognized standard SPDX license, and 9 of the 17 surviving repos (107,534 stars) use it. While this article is not legal advice, AGPL-3.0 generally centers on making modified source code available to network users of a modified version. Review any custom fork or client-facing SaaS embedding with qualified legal counsel.",
    },
    {
      q: "Should a small grooming salon replace MoeGo or Gingr entirely with open-source apps?",
      a: "Usually not right away. None of the 17 surviving repos replicates pet-specific grooming notes, daycare pack rosters, or route-based sitting out of the box. A hybrid path—keeping a dedicated pet booking system and hosted payment checkout while self-hosting docuseal, docmost, freescout, or snipe-it—captures most license savings with much lower operational risk.",
    },
  ],
  sources: [
    { label: "knadh/listmonk (AGPL-3.0)", url: "https://github.com/knadh/listmonk" },
    { label: "krayin/laravel-crm (MIT)", url: "https://github.com/krayin/laravel-crm" },
    { label: "docmost/docmost (AGPL-3.0)", url: "https://github.com/docmost/docmost" },
    { label: "docusealco/docuseal (AGPL-3.0)", url: "https://github.com/docusealco/docuseal" },
    { label: "grokability/snipe-it (AGPL-3.0)", url: "https://github.com/grokability/snipe-it" },
    { label: "inventree/InvenTree (MIT)", url: "https://github.com/inventree/InvenTree" },
    { label: "sysadminsmedia/homebox (AGPL-3.0)", url: "https://github.com/sysadminsmedia/homebox" },
    { label: "zammad/zammad (AGPL-3.0)", url: "https://github.com/zammad/zammad" },
    { label: "killbill/killbill (Apache-2.0)", url: "https://github.com/killbill/killbill" },
    { label: "useplunk/plunk (AGPL-3.0)", url: "https://github.com/useplunk/plunk" },
    { label: "freescout-help-desk/freescout (AGPL-3.0)", url: "https://github.com/freescout-help-desk/freescout" },
    { label: "alextselegidis/easyappointments (GPL-3.0)", url: "https://github.com/alextselegidis/easyappointments" },
    { label: "SolidInvoice/SolidInvoice (MIT)", url: "https://github.com/SolidInvoice/SolidInvoice" },
    { label: "LibreBooking/librebooking (GPL-3.0)", url: "https://github.com/LibreBooking/librebooking" },
    { label: "seatsurfing/seatsurfing (GPL-3.0)", url: "https://github.com/seatsurfing/seatsurfing" },
    { label: "classroombookings/classroombookings (AGPL-3.0)", url: "https://github.com/classroombookings/classroombookings" },
    { label: "sheltermanager/asm3 (GPL-3.0, non-clinical use only)", url: "https://github.com/sheltermanager/asm3" },
    { label: "Snipe-IT Hosted Official Pricing", url: "https://snipeitapp.com/pricing" },
  ],
};

export default article;
