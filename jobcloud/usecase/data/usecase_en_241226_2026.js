window.DECK = {
  "title": "JobCloud, an outside view · Use case, own data · 10 slides",
  "home": "../index.html",
  "key": "usecase_en",
  "slides": [
    {
      "type": "cover",
      "kicker1": "JobCloud, an outside view",
      "kicker2": "Use case, own data · Separate module · 10 slides",
      "title": "What a data collection of my own says about the market",
      "sub": "Own data of 16.12.2026: ads per source, AI share in the inventory, agency register, jobchannel. Aggregates only, no names.",
      "who": "Marcelo Caballero · December 2026\nBasis: four deep research reports and own data, public sources only. Every figure carries its source as a link. The chapter numbers on the slides refer to the consolidated report. It is not part of this work sample.",
      "legend": [["R1", "Claude main report"], ["R1b", "Claude census"], ["R2", "ChatGPT strategic review"], ["R2b", "ChatGPT jobchannel versus JobCloud"], ["FB", "Own fact base and data"], ["Note", "Limitation named by the report itself"]]
    },
    {
      "type": "divider", "kap": "15", "num": "U", "teil": "Use case",
      "kicker": "Separate module · Own data of 16.12.2026 · 10 slides",
      "title": "What a data collection of my own says about the market that the reports only estimate.",
      "q": "",
      "lh": "The slides of this chapter. Read in sequence, their titles are the chapter story",
      "items": [
        "On 16 December 2026, 37,535 ads were online on jobs.ch, 59,900 on arbeit.swiss and 216,449 on jobagent.ch, a factor of 5.8 between marketplace and index, where the reports estimate five to seven.",
        "\"AI\" appears in 970 of 37,535 ads on jobs.ch, 2.6 percent, \"Data Science\" in 987, \"Machine Learning\" in 142, \"LLM\" in 126, \"GenAI\" in 26.",
        "On arbeit.swiss, 1,648 ads name software and 1,243 AI, and ten terms for product and project leadership hit 3,530 ads, 5.9 percent, led by \"Projektleiter\" with 1,827.",
        "Of 2,949 stored ads, 21 fall into the first fit tier and 2,270 into the fifth: the matching market is small, and my own search tool filters it out of the noise.",
        "The SECO register counts 6,982 licensed staffing providers, 40 fewer than in May, 1,829 of them in the canton of Zurich, plus 4,861 placement and 4,185 hiring-out licences across all types.",
        "swissstaffing has 1,002 members, the register 6,982 licensed companies: the association covers one seventh of the licence holders, and R2 calculates with the association's figures.",
        "jobchannel lists 131 platforms on its home page and names 185,000 job alert users, none of the eight JobCloud niche sites is among them, and datacareer.ch belongs to it.",
        "What the own data contribute to the reports: the factor of 5.8 between index and marketplace, the AI share in the inventory, 6,982 agencies beyond the 1,002 association members, and Zurich's weight of 26 percent."
      ],
      "itemNums": ["U1", "U2", "U3", "U4", "U5", "U6", "U7", "U8"]
    },
    {
      "type": "content", "nr": "U1", "kap": "15", "teil": "Use case", "kapLabel": "Own data", "idx": 1, "of": 8, "cat": "Inventory",
      "prov": ["R1", "R1b", "FB"], "est": "Own data of 16.12.2026, counters of the websites",
      "title": "On 16 December 2026, 37,535 ads were online on jobs.ch, 59,900 on arbeit.swiss and 216,449 on jobagent.ch, a factor of 5.8 between marketplace and index, where the reports estimate five to seven.",
      "cap": "Ads per source on 16.12.2026, logarithmic axis. The pointer shows source and time.",
      "layout": "two",
      "notes": [
        "jobs.ch 37,535, arbeit.swiss 59,900, jobagent.ch 216,449 (of which 8,163 in BS, BE, ZG, ZH over the last five days), jobs.nzz.ch 1,473 (486 Zurich), PHZH 390, Coople 348 (331 Flex), Randstad 121, Coopers 71, SuisseCo 11",
        "Factor jobagent to jobs.ch: 216,449 / 37,535 equals 5.8. Reports: five to seven (see chapter 5 and 14)",
        "Note: own data of 16.12.2026, counters of the websites.",
        "jobs.ch: 37,535 is a search with an empty query at 17:25. The regional counters of the site summed to 34,680 on the same day. Module 1 uses that figure."
      ],
      "bridge": "What counts as AI in this inventory can be counted.",
      "sources": [
        {"id": "R1-16", "url": "https://jobs.ch/en", "title": "jobs.ch home page. JobCloud AG (jobs.ch). Published: n.d. Accessed: 16.12.2026."},
        {"id": "R1-27", "url": "https://www.jobagent.ch/", "title": "jobagent.ch home page. jobagent.ch (x28 AG). Published: read 16.12.2026. Accessed: 16.12.…"},
        {"id": "R1b-69", "url": "https://www.jobboardindex.ch/jobportale/jobs-ch", "title": "JobBoard Index profile: jobs.ch. JobAd Agency, Winterthur. Published: Updated 09.12.2026.…"},
        {"id": "R1b-72", "url": "https://jobs.ch/en", "title": "jobs.ch home page. JobCloud AG. Published: n.d. Read 16.12.2026. Accessed: 16.12.2026."},
        {"id": "FB", "url": null, "title": "Own file, stays local: run_overview_v12_161226_2039.md"}
      ],
      "fig": {"type": "hbars", "log": true, "unit": "", "labelW": 280, "items": [
        {"label": "jobagent.ch (index)", "v": 216449, "vl": "216,449", "cls": "dark", "tip": "of which 8,163 in BS, BE, ZG and ZH over the last five days"},
        {"label": "arbeit.swiss (state)", "v": 59900, "vl": "59,900", "cls": "dark"},
        {"label": "jobs.ch (marketplace)", "v": 37535, "vl": "37,535", "cls": "acc", "note": "factor 5.8 to jobagent, the reports estimate 5 to 7"},
        {"label": "jobs.nzz.ch", "v": 1473, "vl": "1,473", "tip": "486 in Zurich"},
        {"label": "PHZH", "v": 390, "vl": "390"},
        {"label": "Coople", "v": 348, "vl": "348", "tip": "331 Flex"},
        {"label": "Randstad", "v": 121, "vl": "121"},
        {"label": "Coopers", "v": 71, "vl": "71"},
        {"label": "SuisseCo", "v": 11, "vl": "11"}
      ]}
    },
    {
      "type": "content", "nr": "U2", "kap": "15", "teil": "Use case", "kapLabel": "Own data", "idx": 2, "of": 8, "cat": "AI terms",
      "prov": ["R1", "FB"], "est": "Term hits in title and text, no deduplication across terms",
      "title": "\"AI\" appears in 970 of 37,535 ads on jobs.ch, 2.6 percent, \"Data Science\" in 987, \"Machine Learning\" in 142, \"LLM\" in 126, \"GenAI\" in 26.",
      "cap": "Hits per term on jobs.ch on 16.12.2026, share of the inventory of 37,535. Toggle between hits and share.",
      "layout": "two",
      "notes": [
        "jobs.ch 16.12.2026: data science 987, ai 970 (2.6 percent), digital transformation 250, machine learning 142, llm 126, artificial intelligence 108, robotics 106, iot 72, genai 26",
        "The reports count AI jobs per year for the whole of Switzerland (see chapter 4)",
        "Note: term hits in title and text, no deduplication across terms."
      ],
      "bridge": "The state channel shows a different vocabulary.",
      "sources": [
        {"id": "R1-133", "url": "https://www.kmu.admin.ch/de/ki-fast-5000-neue-arbeitsplaetze-in-einem-jahr", "title": "Fast neue arbeitsplaetze einem jahr (KMU-Portal of the Confederation, 28.10.2026). Swiss …"},
        {"id": "R1-134", "url": "https://www.swissinfo.ch/eng/workplace/the-swiss-ai-job-market-is-growing-rapidly/92184518", "title": "The swiss job market growing rapidly (swissinfo/Keystone-SDA, 08.10.2026). swissinfo.ch (…"},
        {"id": "FB", "url": null, "title": "Own file, stays local: run_overview_v12_161226_2039.md"}
      ],
      "fig": {"type": "hbars", "unit": "", "labelW": 280, "items": [
        {"label": "data science", "v": 987, "cls": "acc"},
        {"label": "ai", "v": 970, "cls": "acc", "note": "2.6 percent of the inventory"},
        {"label": "digital transformation", "v": 250},
        {"label": "machine learning", "v": 142},
        {"label": "llm", "v": 126},
        {"label": "artificial intelligence", "v": 108},
        {"label": "robotics", "v": 106},
        {"label": "iot", "v": 72},
        {"label": "genai", "v": 26}
      ], "variants": [
        {"label": "Hits", "spec": {}},
        {"label": "Share in percent", "spec": {"unit": " %", "items": [
          {"label": "data science", "v": 2.63, "vl": "2.63", "cls": "acc"},
          {"label": "ai", "v": 2.58, "vl": "2.58", "cls": "acc"},
          {"label": "digital transformation", "v": 0.67, "vl": "0.67"},
          {"label": "machine learning", "v": 0.38, "vl": "0.38"},
          {"label": "llm", "v": 0.34, "vl": "0.34"},
          {"label": "artificial intelligence", "v": 0.29, "vl": "0.29"},
          {"label": "robotics", "v": 0.28, "vl": "0.28"},
          {"label": "iot", "v": 0.19, "vl": "0.19"},
          {"label": "genai", "v": 0.07, "vl": "0.07"}
        ]}}
      ]}
    },
    {
      "type": "content", "nr": "U3", "kap": "15", "teil": "Use case", "kapLabel": "Own data", "idx": 3, "of": 8, "cat": "arbeit.swiss",
      "prov": ["FB"], "est": "Term hits, sum not deduplicated across terms",
      "title": "On arbeit.swiss, 1,648 ads name software and 1,243 AI, and ten terms for product and project leadership hit 3,530 ads, 5.9 percent, led by \"Projektleiter\" with 1,827.",
      "cap": "Hits per term on arbeit.swiss on 16.12.2026 across 59,900 public ads. Toggle between technology and leadership.",
      "layout": "two",
      "notes": [
        "arbeit.swiss 16.12.2026, 59,900 public ads: software 1,648, ai 1,243, automation 1,161, cloud 1,006, data science 379",
        "Ten terms for product and project leadership: projektleiter 1,827, project manager 302, product manager 289, innovation manager 288, product owner 216, business analyst 178, strategy manager 148, transformation manager 129, head of product 85, produktmanager 68, sum 3,530 equals 5.9 percent",
        "Note: term hits, sum not deduplicated across terms."
      ],
      "bridge": "Out of this noise, my own search tool filters the small matching market.",
      "sources": [
        {"id": "FB", "url": null, "title": "Own file, stays local: run_overview_v12_161226_2039.md"}
      ],
      "fig": {"type": "hbars", "unit": "", "labelW": 280, "items": [
        {"label": "software", "v": 1648, "vl": "1,648", "cls": "acc"},
        {"label": "ai", "v": 1243, "vl": "1,243", "cls": "acc"},
        {"label": "automation", "v": 1161, "vl": "1,161"},
        {"label": "cloud", "v": 1006, "vl": "1,006"},
        {"label": "data science", "v": 379}
      ], "variants": [
        {"label": "Technology", "spec": {}},
        {"label": "Product and project leadership", "spec": {"items": [
          {"label": "projektleiter", "v": 1827, "vl": "1,827", "cls": "acc"},
          {"label": "project manager", "v": 302},
          {"label": "product manager", "v": 289},
          {"label": "innovation manager", "v": 288},
          {"label": "product owner", "v": 216},
          {"label": "business analyst", "v": 178},
          {"label": "strategy manager", "v": 148},
          {"label": "transformation manager", "v": 129},
          {"label": "head of product", "v": 85},
          {"label": "produktmanager", "v": 68, "note": "sum 3,530 equals 5.9 percent"}
        ]}}
      ]}
    },
    {
      "type": "content", "nr": "U4", "kap": "15", "teil": "Use case", "kapLabel": "Own data", "idx": 4, "of": 8, "cat": "Fit",
      "prov": ["FB"], "est": "Tiers by my own fit profile",
      "title": "Of 2,949 stored ads, 21 fall into the first fit tier and 2,270 into the fifth: the matching market is small, and my own search tool filters it out of the noise.",
      "cap": "The five fit tiers of the 2,949 stored ads. A click on a tier shows the criteria.",
      "layout": "two",
      "notes": [
        "Tiers: 21 / 102 / 317 / 239 / 2,270, sum 2,949. First tier 0.7 percent, first and second together 4.2 percent",
        "Note: tiers by my own fit profile."
      ],
      "bridge": "The second data source is not the ad but the register of agencies.",
      "sources": [
        {"id": "FB", "url": null, "title": "Own file, stays local: run_overview_v12_161226_2039.md"}
      ],
      "fig": {"type": "funnel", "stages": [
        {"label": "Tier 5", "vl": "2,270 ads, 77 percent", "note": "No relation to the profile, only stored"},
        {"label": "Tier 4", "vl": "239 ads", "note": "Distant relation"},
        {"label": "Tier 3", "vl": "317 ads", "note": "Partial fit"},
        {"label": "Tier 2", "vl": "102 ads, 3.5 percent", "note": "Fit with reservations"},
        {"label": "Tier 1", "vl": "21 ads, 0.7 percent", "acc": true, "note": "Fit on all criteria"}
      ]}
    },
    {
      "type": "content", "nr": "U5", "kap": "15", "teil": "Use case", "kapLabel": "Own data", "idx": 5, "of": 8, "cat": "Register",
      "prov": ["R2", "FB"], "est": "Own evaluation of the public SECO register",
      "title": "The SECO register counts 6,982 licensed staffing providers, 40 fewer than in May, 1,829 of them in the canton of Zurich, plus 4,861 placement and 4,185 hiring-out licences across all types.",
      "cap": "Licensed staffing providers per canton according to the SECO register on 16.12.2026. Toggles: licences and the comparison with May.",
      "layout": "two",
      "notes": [
        "Companies 6,982 (May 2026: 7,022), responsible persons 7,300, branches 363 (265 companies with branches), e-mail for 6,981",
        "Cantons: ZH 1,829 (26.2 percent), BE 606, GE 577, ZG 507, VD 487, AG 438, SG 343, BS 332, LU 290",
        "Placement: 1,420 domestic plus 3,234 international plus 207 FL equals 4,861. Hiring-out: 1,868 plus 2,212 plus 105 equals 4,185",
        "Aggregates only, no persons, no contact data. Reports on agencies: see chapter 5",
        "Note: own evaluation of the public SECO register."
      ],
      "bridge": "The association covers only part of this register.",
      "sources": [
        {"id": "R2-58", "url": "https://dam-api.bfs.admin.ch/hub/api/dam/assets/35408373/master#page=10", "title": "E26: BFS Aktuell • Working conditions and occupational mobility dam-api.bfs.admin.ch 3 Jul 202…"},
        {"id": "R2-64", "url": "https://www.swissstaffing.ch/de/Branche-Politik/Branchenstatistiken/Jahresstatistiken.php", "title": "E26: Jahresstatistiken - Branchenzahlen Temporärbranche | swissstaffing swissstaffing.ch Undat…"},
        {"id": "R2-65", "url": null, "title": "E26: Werbeaufwand Schweiz 2025 assets.beunity.app 2025 edition Document"},
        {"id": "R2-224", "url": "https://dam-api.bfs.admin.ch/hub/api/dam/assets/36688314/master#page=5", "title": "E26: FSO • Labour force 2025 dam-api.bfs.admin.ch 16 Apr 2026 Extract"},
        {"id": "R2-342", "url": "https://www.swissstaffing.ch/de/Branche-Politik/Branchenstatistiken/Jahresstatistiken.php", "title": "E26: Jahresstatistiken - Branchenzahlen Temporärbranche | swissstaffing swissstaffing.ch Undat…"},
        {"id": "R2-374", "url": null, "title": "E26: Werbeaufwand Schweiz 2025 assets.beunity.app 2025 edition Document"},
        {"id": "R2-90", "url": "https://www.seco.admin.ch/de/private-arbeitsvermittlung-und-personalverleih", "title": "Private Arbeitsvermittlung und Personalverleih seco.admin.ch Undated here Document"},
        {"id": "R2-385", "url": "https://www.seco.admin.ch/de/private-arbeitsvermittlung-und-personalverleih", "title": "Private Arbeitsvermittlung und Personalverleih seco.admin.ch Undated here Document"},
        {"id": "FB", "url": null, "title": "Own file, stays local: vzavg_full_161226_2124.xlsx"}
      ],
      "fig": {"type": "hbars", "unit": "", "labelW": 220, "items": [
        {"label": "Zurich", "v": 1829, "vl": "1,829", "cls": "acc", "note": "26.2 percent"},
        {"label": "Bern", "v": 606},
        {"label": "Geneva", "v": 577},
        {"label": "Zug", "v": 507},
        {"label": "Vaud", "v": 487},
        {"label": "Aargau", "v": 438},
        {"label": "St. Gallen", "v": 343},
        {"label": "Basel-Stadt", "v": 332},
        {"label": "Lucerne", "v": 290}
      ], "variants": [
        {"label": "Per canton", "spec": {}},
        {"label": "Licences", "spec": {"labelW": 340, "items": [
          {"label": "Placement domestic", "v": 1420, "vl": "1,420", "cls": "acc"},
          {"label": "Placement international", "v": 3234, "vl": "3,234", "cls": "acc"},
          {"label": "Placement FL", "v": 207, "cls": "acc", "note": "sum 4,861"},
          {"label": "Hiring-out domestic", "v": 1868, "vl": "1,868", "cls": "dark"},
          {"label": "Hiring-out international", "v": 2212, "vl": "2,212", "cls": "dark"},
          {"label": "Hiring-out FL", "v": 105, "cls": "dark", "note": "sum 4,185"}
        ]}},
        {"label": "May versus December", "spec": {"type": "bars", "cats": ["Companies", "Responsible persons", "Branches"], "series": [
          {"name": "May 2026", "vals": [7022, 7352, 373], "color": "#8a9099"},
          {"name": "December 2026", "vals": [6982, 7300, 363], "color": "#1b6f6a"}
        ]}}
      ]}
    },
    {
      "type": "content", "nr": "U6", "kap": "15", "teil": "Use case", "kapLabel": "Own data", "idx": 6, "of": 8, "cat": "Association",
      "prov": ["R2", "FB"], "est": "Assignment from my own evaluation of June 2026",
      "title": "swissstaffing has 1,002 members, the register 6,982 licensed companies: the association covers one seventh of the licence holders, and R2 calculates with the association's figures.",
      "cap": "Register and association: 6,982 licensed companies, 1,002 members, 960 of them matched to the register.",
      "layout": "two",
      "notes": [
        "swissstaffing 1,002 members (02.06.2026, directory live 1,009). 1,002 of 6,982 equals 14.4 percent",
        "960 members matched to the register, 42 not matched (02.06.2026)",
        "R2 uses swissstaffing for temporary staffing revenue and temporary workers, R1 names 226 placement firms from another source (see chapter 5)",
        "Note: assignment from my own evaluation of June 2026."
      ],
      "bridge": "Even the largest niche network can be measured at its home page.",
      "sources": [
        {"id": "R2-58", "url": "https://dam-api.bfs.admin.ch/hub/api/dam/assets/35408373/master#page=10", "title": "E26: BFS Aktuell • Working conditions and occupational mobility dam-api.bfs.admin.ch 3 Jul 202…"},
        {"id": "R2-64", "url": "https://www.swissstaffing.ch/de/Branche-Politik/Branchenstatistiken/Jahresstatistiken.php", "title": "E26: Jahresstatistiken - Branchenzahlen Temporärbranche | swissstaffing swissstaffing.ch Undat…"},
        {"id": "R2-65", "url": null, "title": "E26: Werbeaufwand Schweiz 2025 assets.beunity.app 2025 edition Document"},
        {"id": "R2-224", "url": "https://dam-api.bfs.admin.ch/hub/api/dam/assets/36688314/master#page=5", "title": "E26: FSO • Labour force 2025 dam-api.bfs.admin.ch 16 Apr 2026 Extract"},
        {"id": "R2-342", "url": "https://www.swissstaffing.ch/de/Branche-Politik/Branchenstatistiken/Jahresstatistiken.php", "title": "E26: Jahresstatistiken - Branchenzahlen Temporärbranche | swissstaffing swissstaffing.ch Undat…"},
        {"id": "R2-374", "url": null, "title": "E26: Werbeaufwand Schweiz 2025 assets.beunity.app 2025 edition Document"},
        {"id": "FB", "url": null, "title": "Own file, stays local: swissstaffing_members_full_020626_2259.xlsx"}
      ],
      "fig": {"type": "cards", "cols": 3, "items": [
        {"n": "6,982", "l": "Licensed companies in the SECO register", "t": "As of 16.12.2026", "cls": "dark"},
        {"n": "1,002", "l": "Members of swissstaffing", "t": "02.06.2026, directory live 1,009", "cls": "acc"},
        {"n": "14.4 %", "l": "Share of the association among the licence holders", "t": "1,002 of 6,982, one seventh"},
        {"n": "960", "l": "Members matched to the register", "t": "42 not matched (June 2026)"},
        {"n": "R2", "nsm": true, "l": "calculates with the association", "t": "Temporary staffing revenue and temporary workers from swissstaffing (chapter 5)"},
        {"n": "R1", "nsm": true, "l": "names 226 placement firms", "t": "from another source (chapter 5)"}
      ]}
    },
    {
      "type": "content", "nr": "U7", "kap": "15", "teil": "Use case", "kapLabel": "Own data", "idx": 7, "of": 8, "cat": "jobchannel",
      "prov": ["R1b", "R2b", "FB"], "est": "Reach is jobchannel's own claim only",
      "title": "jobchannel lists 131 platforms on its home page and names 185,000 job alert users, none of the eight JobCloud niche sites is among them, and datacareer.ch belongs to it.",
      "cap": "jobchannel by its own home page on 16.12.2026: platforms, page views, alert users.",
      "layout": "two",
      "notes": [
        "131 platforms on the home page (16.12.2026), 4 million page views per month by its own claim, around 185,000 job alert users, datacareer.ch in the network",
        "None of the eight JobCloud niche sites in the list",
        "Count 125 (reports, domains) versus 131 (home page, mentions): see chapter 14",
        "Note: reach is jobchannel's own claim only."
      ],
      "bridge": "What the own data contribute to the reports, in four points.",
      "sources": [
        {"id": "R1b-1", "url": "https://www.jobchannel.ch/de/main/angebote/", "title": "jobchannel Angebote (offers and prices). jobchannel ag. Published: n.d. Read 16.12.2026. …"},
        {"id": "R1b-6", "url": "https://www.jobchannel.ch/", "title": "jobchannel home page (German). jobchannel ag. Published: n.d. Stored copy of 16.12.2026. …"},
        {"id": "R2b-1", "url": "https://www.jobchannel.ch/", "title": "Jobchannel • German homepage Network claim, audience measures and platform directory jobc…"},
        {"id": "R2b-4", "url": "https://www.jobchannel.ch/de/main/so-funktionierts/", "title": "Jobchannel • How it works Partner types, employer website collection and alerts jobchanne…"},
        {"id": "FB jobchannel", "url": null, "title": "Own file, stays local: jobchannel_ch_startseite_text_161226_1923.md"}
      ],
      "fig": {"type": "cards", "cols": 3, "items": [
        {"n": "131", "l": "Platforms on the home page", "t": "The reports count 125 domains, count of domains versus mentions (chapter 14)", "cls": "acc"},
        {"n": "4 m", "l": "Page views per month", "t": "Own claim, no measurement month", "cls": "dark"},
        {"n": "185,000", "l": "Job alert users", "t": "Own claim, active in the last 30 days", "cls": "dark"},
        {"n": "0", "l": "JobCloud niche sites in the network", "t": "None of JobCloud's eight niche sites is listed"},
        {"n": "datacareer.ch", "nsm": true, "l": "belongs to the network", "t": "One of the platforms for data professions"},
        {"n": "Chapter 5", "nsm": true, "l": "Classification", "t": "jobchannel as a direct competitor for the ad budget, not as market leader"}
      ]}
    },
    {
      "type": "content", "nr": "U8", "kap": "15", "teil": "Use case", "kapLabel": "Own data", "idx": 8, "of": 8, "cat": "Contribution",
      "prov": ["FB"], "est": "",
      "title": "What the own data contribute to the reports: the factor of 5.8 between index and marketplace, the AI share in the inventory, 6,982 agencies beyond the 1,002 association members, and Zurich's weight of 26 percent.",
      "cap": "Four contributions of the own data to the reports. The chapters named are those of the consolidated report.",
      "layout": "two",
      "notes": [
        "Size ratio jobagent to jobs.ch: factor 5.8 measured, the reports estimate five to seven (chapter 5, 14)",
        "AI segment: 2.6 percent of the jobs.ch ads name AI, the reports name almost 5,000 AI jobs per year (chapter 4)",
        "Agencies: 6,982 licensed companies against 1,002 association members, R2 calculates with the association (chapter 5)",
        "Regional weight: Zurich holds 26.2 percent of the licensed agencies and 45 percent of the AI jobs (chapter 4)"
      ],
      "bridge": "End of the use case, back to the start page.",
      "sources": [
        {"id": "FB", "url": null, "title": "Own file, stays local: run_overview_v12_161226_2039.md"}
      ],
      "fig": {"type": "cards", "cols": 2, "items": [
        {"n": "5.8", "l": "Size ratio jobagent to jobs.ch", "t": "Measured on 16.12.2026. The reports estimate five to seven (chapter 5 and 14)", "cls": "acc"},
        {"n": "2.6 %", "l": "AI share in the inventory of jobs.ch", "t": "970 ads name AI. The reports count almost 5,000 AI jobs per year for the whole of Switzerland (chapter 4)", "cls": "acc"},
        {"n": "6,982", "l": "Licensed agencies", "t": "against 1,002 association members. R2 calculates with the association (chapter 5)", "cls": "dark"},
        {"n": "26.2 %", "l": "Zurich's weight", "t": "of the licensed agencies are based in Zurich, plus 45 percent of the AI jobs (chapter 4)", "cls": "dark"}
      ]}
    }
  ]
};
