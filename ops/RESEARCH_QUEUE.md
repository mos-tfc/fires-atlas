# Research Queue

Owned by **Signaller**. Monthly, in the first week: **one update prompt per region, at most 5 armies each** (changes since each army's date in `research/LAST_UPDATED.json`; `node tools/mass_prompt.mjs` writes them all). Other weeks: at most **3 gap-fill prompts**. Never more than 3 prompts in a week or 3 open at once.
The open prompts (and only those) are on are shown to the owner on the Research Desk page: https://claude.ai/artifact/NjnHgsE85gLcGz1PJt9rTV
Prompts live in `ops/research/prompts/` and are regenerated just before hand-out. Gap-fill prompts (`node tools/gap_prompt.mjs "<Country>"`) cover standing gaps only; add `--with-changes` to include news since the army's date.
Status: Queued · Handed out (date) · Returned (date) · Done (date) · Named only

## Priority order (thinnest first)

| # | Prompt | Why it matters for learners | Status |
|---|---|---|---|
| 0 | Monthly updates: Americas and Europe; Northeast Asia; Southeast Asia and Oceania (`prompts/update-*.md`) | Keeps every army current | Update 1 (Americas and Europe) returned and loaded 24 Nov: 19 news items, 2 exercises; update 2 (Northeast Asia) returned and loaded 24 Nov: 13 news items, 2 exercises, 2 corrections; update 3 (Southeast Asia and Oceania) returned and loaded 24 Nov: 10 news items, 2 exercises updated. All three monthly updates done |
| 0a | New army: India (`prompts/new-india.md`, from `node tools/new_country_prompt.mjs "India"`) | Twelfth army; already in Super Garuda Shield and Talisman Sabre | Done (25 Nov): 20 entries, 5 lessons, 5 news, kill chain, 2 exercises. Next gap fill: the May 2025 India–Pakistan clash (not in the report) |
| 0b | India gap fill (`prompts/india.md`, focus: May 2025 India–Pakistan clash) | Recent combat lessons missing from the first report | Done (26 Nov): 10 entries added, 5 entries updated |
| 1 | Ukraine gap fill (`prompts/ukraine.md`) | 13 entries; no liaison or rocket entries; no training entries | Done (25 Nov): 12 entries added, 2 entries corrected |
| 2 | China gap fill (`prompts/china.md`) | 12 entries; four areas missing (drones, gunnery, counter-fire, sustainment) | Done (26 Nov): 13 entries added |
| 3 | South Korea gap fill (`prompts/south-korea.md`) | 17 entries; no ammunition or training entries | Queued (week 3; first version handed out 21 Nov) |
| 4 | Japan gap fill (`prompts/japan.md`) | 17 entries; no lessons entries | Done (26 Nov): 10 entries added, 10 entries updated |
| 5 | North Korea gap fill (`prompts/north-korea.md`) | 18 entries; 5 rest on assessment only; no training entries | Handed out (26 Nov, for week of 30 Nov) |
| 6 | Australia gap fill (`prompts/australia.md`) | 18 entries; no training entries | Queued (week 4) |
| 7 | Russia gap fill (`prompts/russia.md`) | 27 entries; thin on liaison, ammunition and gunnery | Queued (week 4) |
| 8 | US source links: 9 sources Archivist could not find (list below) | Lets learners check sources for themselves | Queued (week 4, with Russia) |

## Japan official-source rewrite (queued 26 Nov 2026; Desk week of 14 Dec)
- Japan regional artillery reorganisation entry: confirm 4th Artillery Regiment change date (2018 vs 2019) from MOD/JGSDF sources.
- Type 96 120mm self-propelled mortar and Type 99 155mm SPH spec cards: official JGSDF/ATLA figures. Search on 26 Nov found no official page (only Wikipedia, motor-fan, game wikis); cards stay Reported until found.

## US source links
Archivist, 21 Nov 2026: 27 of 43 named sources linked (26 applied; one uncertain match held back); one wrong citation corrected (FM 3-09.8 → TC 3-09.81).

**For the owner's combined prompt (find a free public copy, or the current official equivalent; same or newer edition only):**
- usa-ttp-uas: CRS "US Army Transformation in Contact" (2024) — closest found: CRS R47985
- joint-ttp-jtc, joint-ttp-tst, joint-ttp-collection: JP 3-60 Joint Targeting, 2024 edition (only older public copies found)
- usa-eq-bfist: US Army Weapon Systems Handbook, 2022 edition (only 2020–2021 found)
- usa-trn-13f: Fires Center of Excellence course catalogue (2023)
- usa-trn-jfo: Joint Fires Observer Memorandum of Agreement (2021)
- les-ukraine-cb: CSIS "Counter-Battery Warfare in Ukraine" (2023) — title not found; may be misnamed
- les-nk-2020: RUSI "Military Lessons of the Nagorno-Karabakh Conflict" (2021) — exact title not found
- les-gaza-2023: Modern War Institute Urban Warfare Project case study on Gaza (2024)
- usa-les-survivability: "LSCO and Command Post Survivability" (US Army, 2024) — too generic to find
- les-ta-ctc-weak, les-c2-ctc-trends: CALL "FY24 CTC Trends, No. 25-07"
- joint-trn-pc: "Army Public Affairs (March 2025)" — vague; possible match is the 9 March 2025 Project Convergence Capstone 5 story

**Named only (no public copy; not put to the owner):**
- joint-eq-nabk: STANAG 4355 — NATO standard sold through standards bodies, not free
- usa-eq-llsr: TM 11-5855-315-10 (LLDR operator's manual) — Army technical manuals are distribution-restricted; not to be sought (open sources only)

## South Korea gap fill loaded (26 Nov 2026)
10 new entries, 11 corrections. Doubts logged, not changed:
- kor-eq-k10 says 18 K10 per 18-gun battalion; the report says trade sources give one K10 per two K9 but cites no openable source. Needs a dated primary source.
- Northwest Islands Defense Command (June 2011): AEI source blocked; carried as Reported in kor-les-yeonpyeong.
- RUSI Journal 2024 sustainment judgement: tandfonline blocked; carried as Reported.
- Report errors corrected: ATCIS 2nd phase completion was announced 26 Oct 2026 (not 29 Jan 2026); Counter-Provocation Plan signed 22 Mar 2013 (not April). The 2,200 tanks / 5,600 guns / 310 MLRS white-paper figures were not in the source opened and were not used.

## North Korea gap fill loaded (26 Nov 2026)
6 new entries, 5 corrections. Left out:
- "50 years of pre-calculated KPA firing data": the cited Nautilus text says the ROK had 50 years to locate KPA guns, not that the KPA pre-computed data. Dropped.
- Urban lethal radius "about 10 m": not found in the TNSR text; entry says only "much smaller".
- 38 North pages (drone programme Sept 2025, Kusong buildings Mar 2026, stealth UAV Nov 2026) blocked; the stealth-UAV article title could not be confirmed by search. October 2026 stealth UAV and Kusong figures not used. Saetbyol-4 35 m wingspan and airframe numbers not used.
- DIA 2021 and US Army CRINK-2 PDFs could not be opened; claims resting only on them were not used.
- O Jin U Academy and senior academies: only the October 2024 drill (WION, title confirmed by search) used; state-media books not used as sources.

## Japan official sources loaded (27 Nov 2026)
- New entry jpn-org-regional-arty: Western Army Artillery Regiment formed 27 Mar 2018 (8th Division page); 4th Artillery Regiment reorganised end of Mar 2019 into its 4th Battalion (Camp Kurume page). Both mod.go.jp pages block automated fetches; content confirmed by search of the official pages (BLOCKED-CONFIRMED).
- jpn-eq-type99: crew 4, about 40 t, 49 km/h now official (Defense of Japan 2014 reference table, opened). Range, rate of fire and road range: no official figure; stay Reported.
- Type 96: the JGSDF vehicles page could not be opened and search found no official copy of the figures; card stays Reported. The report's towed 120mm RT glossary figures (8.1 km, 15–20 rds/min) were not used for the self-propelled version.
- Not used: other regional armies' reorganisations (10th Artillery Regiment, Eastern Army) and the "Integrated Targeting" cell; no official source checked. Carried as one Reported line.

## Australia gap fill loaded (27 Nov 2026)
3 new entries (aus-les-fpv-authority, aus-trn-school, aus-trn-exercises), lesson aus-1-5, NASAMS correction. Australian government sites time out from the container; titles and facts confirmed by search.
Left out (not confirmed): "Best by Test" 2025 win by 104 Battery (search found only the Feb 2024 contest, 109 Battery); the Cove silent-watch power figures (article not found); Exercise Nigrum Pugio (not found); Land Combat College FPV role; ROGC review; OWL-B and Hawkei figures (vendor datasheet PDF not readable; Hawkei is a vehicle, not a fires system). The M777 "manual setup" correction no longer applies to the current entry text.

## Russia gap fill loaded (27 Nov 2026) — first run through Antigravity CLI
Report: 5,781 words, 8 proposed entries, 41 source links (all resolved to real pages). Loaded 4 entries (rus-ttp-cop, rus-ttp-fire-norms, rus-trn-schools, rus-trn-exercises), lesson rus-1-5, 2 corrections (counter-battery loop and radar shortage; RPMK-1 Ulybka detail).
Accuracy check: 21 specific claims checkable against opened pages; 16 held, 5 wrong or not in the cited source (annihilation percentages; Zapad 2025 "13,000 troops", Malva and counter-battery focus, Kaliningrad; single-gun dispersion not in "Meatgrinder"). About a third of sources could not be read here (CAT-UXO pages render by script; Janes, IISS, CSIS, ARES, prlib blocked).
Not loaded: 152mm shells and fuzes (CAT-UXO unreadable), cluster rockets and Zemledeliye (specifics unverified), ground-air deconfliction (analysis only), dispersal and anti-drone protection (not in cited RUSI report), glide bombs with artillery (IISS blocked), Zoopark-1M and 1V12 figures (aggregator sources).

## US source links (27 Nov 2026, via Antigravity CLI; every link opened by Claude)
Linked (5 entries): joint-ttp-jtc, joint-ttp-tst, joint-ttp-collection → JP 3-60, 31 Jan 2013 edition (National Security Archive; 2018 and 2024 editions are CAC-only); les-nk-2020 → two RUSI 2020 pieces (Democratisation of Precision Strike; Key to Armenia's Tank Losses); joint-trn-pc → DVIDS, 9 Mar 2025, PC-C5 story.
Settled, no public copy (stay named): les-ta-ctc-weak, les-c2-ctc-trends (CALL No. 25-07 "CTC Trends for FY2024" exists; full text CAC-only); usa-trn-jfo (JFO MOA superseded by JFS ESC AP MOU 2024-03, not public); usa-trn-13f (no public 2023 catalogue; ATRRS is CAC-only).
Title not found (citation probably wrong): usa-ttp-uas (no CRS "Transformation in Contact"; R47985 is about force structure and does not use the phrase); les-ukraine-cb (no CSIS piece by that title; candidates blocked here); usa-les-survivability (no such title; Field Artillery journal "Dispersed Command Posts in LSCO" 2024 is the nearest, page blocked here); les-gaza-2023 (no 2024 MWI Gaza case study; MWI #14 covers Cast Lead 2008–09, not a match).
usa-eq-bfist: no 2022 Weapon Systems Handbook was published (series went 2020–21 then 2023, now the Acquisition Program Portfolio); asc.army.mil pages blocked here.
The CLI gave one wrong link (item 4: an AR 350-1 PDF labelled as the ATRRS catalogue); not used.

## Monthly sweep gaps, 1 Dec 2026 (for the owner; Signaller to pace)
The sweep's country researchers could open no pages (hosts such as defense.gov, army.mil, mindef.gov.sg, defensenews.com, shephardmedia.com, antaranews.com did not resolve), so nothing was loaded. Unverified leads, none to go into the app until opened and checked:
- United States: M109A7 $535M award date (14 May or 16 June 2026; app has 2026-06-16): check the defense.gov contract notice. Leads: Marine NMESIS battalion, Mobile Tactical Cannon, Table XVIII, 75th FA Bde at Project Convergence.
- Russia: Sarma 300mm MLRS (no entry in app); Iskander and Tornado-S coverage; MoD summaries for 24 Nov to 1 Dec.
- Ukraine: Bohdana first combat use, Flamingo production, USF November figures.
- China: PCH-191 firing the 750mm army tactical missile (CCTV, Aug 2026); USCC 2026 annual report chapter 2.
- South Korea: KTSSM-I Block II; AUSA 2026 K9 Mobile Howitzer (XM1776) option (quantities conflict, 9 or 12).
- North Korea: KCNA reports of 25 to 26 Nov and a reported Xi–Kim state visit (30 Nov). Re-check kpa-pol-nuclear, kpa-eq-deep-fires, kpa-les-russia-interop.
- Japan: Defense News 25 Nov, Japan–India Letter of Intent for Type 25 firing on Indian ranges (could add a line to jpn-eq-type25); Type 25 range figures conflict, give none without an official source.
- India: winged-shell and 155mm beyond 100km item (17 Nov); Pinaka extended-range tests (year not stated); coverage of Suryastra, Shaktibaan, Shakti ACCCS, Swathi, SATA.
- Australia: AS9 first-delivery date conflict; Huntsman delivery status; Mission Talon Strike.
- Malaysia: whether the 36-gun LG1 Mk III letter of intent has become a contract; ARTHUR, GAPU, mortars.
- Indonesia: 12 AAV M-35 delivered to the Marines; RRI item on Field Artillery Center modernisation.
- Singapore: Bersama Lima start date, Agni Warrior venue, Precision Land Shooter identity (all press-only).

## December 2026 regional updates loaded (1 Dec 2026, via Antigravity CLI)
Four reports, about 12,500 words, 78 source pages; 58 opened here, the rest blocked (Janes partly, IISS, Consilium, several army.mil pages). 23 news items loaded, each checked against an opened page; Albania HIMARS item re-dated to 17 Nov with the State Department notice.
Not loaded (unverified or source mismatch): K9 GPS fuze contract (link pointed to an unrelated tugboat article); Sarma combat claim (Deagel only); Pokrov Cossack battalion (ISW page not opened); Japan C2 integration budget (Taiwan News citing Nikkei; not opened); Ivy Sting 7 (army.mil blocked); EUMAM extension (Consilium blocked); USF casualty claims; Agni Warrior 2026 TTX (tag page, not an article); Trident 2026, Latopsfib and ARTP 26.3 (limited fires content).
Entry updates suggested by the reports but not yet applied: Flamingo in ukr-eq-neptune; RCH 155 in Ukraine's gun list; 1/10 Marines Medium Missile Battalion (9 Oct); PrSM combat use in Operation Epic Fury.

## Survey, met and artillery recce round (1 Dec 2026, via Antigravity CLI)
Three regional reports (about 15,000 words, 132 source pages; 98 opened, army.mil and several Japanese and Australian government pages blocked). Loaded 7 entries: ukr-ttp-met, ukr-ttp-positions, ind-ttp-met, ind-ttp-position-recce, chn-eq-met, kor-eq-positioning, idn-eq-met-fc; corrections to rus-ttp-manual-met (1T12-2M, 1B77, strike on Ulybka) and aus-eq-as9 (30 seconds to fire). New comparison lesson tfd-cmp-4-2.
Not loaded: US (sources on army.mil blocked here; US already well covered), Japan (official pages blocked), Australia met and survey (RAA liaison letters did not support the claims), Malaysia (met claims not in sources), North Korea (doctrine source too general), Russian single-gun dispersion and China BeiDou positioning (not in cited sources). Singapore prompt queued separately.
Singapore (open sources, owner decision 1 Dec 2026): report of 2,951 words, 14 public sources (MINDEF, Defence PIONEER, CNA, NAS archives), all opened. The existing entry sgp-ttp-fams already covered FAMS and recce and survey, so it was strengthened, not duplicated: R&S team and T16-1 theodolite, FAMS balloon to 20 km, Thunder Warrior 2026 live firing with FAMS, Forging Sabre 2025 drones and DROID. Not used: claims of GPS-denied training routines not stated in the sources.
Own-language follow-up (1 Dec 2026): 7,801 words, 48 pages; quotes in Japanese, Chinese, Russian, Korean and Malay checked word for word. Loaded: new entry rus-ttp-roving-guns (Krasnaya Zvezda: roving guns; Komandor-VT tablet); corrections to rus-ttp-manual-met (Ulybka-M to Buryatia, 40 km), chn-eq-met (met detachments and data filtering, PLA Daily), chn-ttp-four-antis (快打快撤, dispersal and decoys, PLA Daily Dec 2024), jpn-eq-type19 (ATLA: inertial reference unit), kpa-ttp-fdc (KCNA: automated fire-command system on upgraded 240mm MLRS). Still not found in official sources: Japan JMMQ-M5 met and survey detail (mod.go.jp pages blocked; quotes not confirmed), China BeiDou gun positioning (quotes not on the pages), North Korea met, Malaysia met and survey (Hansard covers SPH procurement only).
