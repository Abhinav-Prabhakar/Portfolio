/* ------------------------------------------------------------------
   Selected work

   Three lanes of bare thumbnails drifting at different speeds. Every
   project with a screenshot is here; wherever a project has a demo
   clip — its README GIF or a recorded tour — the tile plays it on hover.

   The lane is a JS track so it can ease to a stop under the pointer
   and glide back up, loop without a seam, and pause for keyboard
   focus while bringing the focused tile into view.

   The strip is also a physical belt: grab it and it follows the
   pointer, throw it and it keeps the velocity it was given while the
   throw decays back into the idle drift.
   ------------------------------------------------------------------ */

(() => {
  "use strict";

const PROJECTS = [
    {
      name: "LLMsExplained",
      url: "https://abhinav-prabhakar.github.io/LLMsExplained/",
      img: "llms",
      video: "llms",
      ratio: 1440 / 900,
      tags: ["AI", "Education"],
      blurb:
        "Seven hand-drawn field books and six workshops that rebuild GPT-2, Llama 3, BERT, Mixtral, Qwen 2.5 and Gemma 2 from scratch — 200 chapters, every page drawn and playable.",
    },
    {
      name: "Lunchly",
      url: "https://lunchly-flax.vercel.app",
      img: "lunchly",
      video: "lunchly",
      ratio: 1440 / 900,
      tags: ["Health", "AI"],
      blurb:
        "Photograph a packed lunchbox and get an honest score, the foods most likely to come home untouched, one swap for tomorrow, and a five-day plan that learns from the answer.",
    },
    {
      name: "Valor",
      url: "https://abhinav-prabhakar.github.io/Valor/",
      img: "valor",
      video: "valor",
      ratio: 1440 / 900,
      tags: ["Productivity", "Games"],
      blurb:
        "Eight disciplines on one journey: an ember-lit dashboard of ranks, relics, seals and trophies that saves every deed in your browser and marks each milestone with a ceremony.",
    },
    {
      name: "Abyssal",
      url: "https://abhinav-prabhakar.github.io/Abyssal/",
      img: "abyssal",
      video: "abyssal",
      ratio: 1440 / 900,
      tags: ["3D", "Simulation"],
      blurb:
        "A 64-metre deep-ocean research submarine dives from dawn on the surface to the abyss — five compartments to walk, 26 stations to work and 12,000 creatures outside the hull.",
    },
    {
      name: "Bookmove",
      url: "https://abhinav-prabhakar.github.io/Bookmove/",
      img: "bookmove",
      video: "bookmove",
      ratio: 1440 / 900,
      tags: ["Chess", "Learning"],
      blurb:
        "How to Reassess Your Chess rebuilt for the browser — import a PDF you already own, keep the board docked beside the page, and drill each imbalance against Stockfish.",
    },
    {
      name: "Kindred",
      url: "https://abhinav-prabhakar.github.io/Kindred/",
      img: "kindred",
      video: "kindred",
      ratio: 1440 / 900,
      tags: ["Civic", "Community"],
      blurb:
        "Find community projects that fit the hour, skill or few pounds you actually have, keep a quiet plot of your giving, and keep every request and note on your own device.",
    },
    {
      name: "GroceryRun",
      url: "https://abhinav-prabhakar.github.io/GroceryRun/",
      img: "groceryrun",
      video: "groceryrun",
      ratio: 1440 / 900,
      tags: ["3D", "Commerce"],
      blurb:
        "Paste a shopping list and get a walking route through a two-level 3D market — heavy things where they belong, the cold run last, and a family shop that hands off live.",
    },
    {
      name: "Oracle",
      url: "https://github.com/Abhinav-Prabhakar/Oracle",
      img: "oracle",
      video: "oracle",
      ratio: 1440 / 900,
      tags: ["macOS", "AI"],
      blurb:
        "Cmd+Shift+Space and speak: a native menu-bar voice assistant with 13 tools across the web, the Mac, files and shell — and a confirmation before it runs anything destructive.",
    },
    {
      name: "Runway",
      url: "https://github.com/Abhinav-Prabhakar/Runway",
      img: "runway",
      video: "runway",
      ratio: 1440 / 900,
      tags: ["AI", "Voice"],
      blurb:
        "An ignition sequence and a glowing orb hide a full voice-agent loop — speech in, streamed answer out, four personas and a demo mode that runs without an API key.",
    },
    {
      name: "Bitstorm",
      url: "https://abhinav-prabhakar.github.io/Bitstorm/",
      img: "bitstorm",
      video: "bitstorm",
      ratio: 1440 / 900,
      tags: ["Education", "Web"],
      blurb:
        "BITSAT practice at real exam pace: a per-question timer, full mock exams with a question palette, analytics and a mistake book that remembers every miss.",
    },
    {
      name: "Funding Explorer",
      url: "https://abhinav-prabhakar.github.io/FundingExplorer/",
      img: "fundingexplorer",
      video: "fundingexplorer",
      ratio: 1440 / 900,
      tags: ["Data", "Finance"],
      blurb:
        "An atlas of 2026 startup capital — 815 equity rounds and $13.1B across 59 markets, with every chart acting as a filter and every column sortable.",
    },
    {
      name: "SeatCheck",
      url: "https://abhinav-prabhakar.github.io/SeatCheck/",
      img: "seatcheck",
      video: "seatcheck",
      ratio: 1440 / 900,
      tags: ["3D", "Simulation"],
      blurb:
        "276 seats in Screen Eleven, measured before you book — click one and the camera sits you down, with screen angles, neck pitch, sightlines and nearest exits in numbers.",
    },
    {
      name: "Spanish Library",
      url: "https://abhinav-prabhakar.github.io/SpanishLibrary/",
      img: "spanish",
      video: "spanish",
      ratio: 1440 / 900,
      tags: ["Language", "Education"],
      blurb:
        "A six-volume Spanish course from A1 to C2 — 682 pages, 4,753 glossed words and five picture guides for Mexico City, written the way the city actually speaks.",
    },
    {
      name: "Bengali Library",
      url: "https://abhinav-prabhakar.github.io/BengaliLibrary/",
      img: "bengali",
      ratio: 1440 / 900,
      tags: ["Language", "Education"],
      blurb:
        "A six-volume Bengali course from A1 to C2 — 751 pages, 3,829 glossed words and five picture guides for Kolkata, romanised on every line so the script can wait.",
    },
    {
      name: "Meridian Station",
      url: "https://abhinav-prabhakar.github.io/MeridianStation/",
      img: "meridianstation",
      video: "meridianstation",
      ratio: 1440 / 810,
      tags: ["3D", "Games"],
      blurb:
        "A first-person escape room sealed in 1962: nine rooms, four tokens and one blast door, lit by baked bounce at 60 fps with no game engine.",
    },
    {
      name: "Rail Darshan",
      url: "https://abhinav-prabhakar.github.io/RailDarshan/",
      img: "raildarshan",
      video: "raildarshan",
      ratio: 1440 / 680,
      tags: ["3D", "Cities"],
      blurb:
        "Indian Railways rebuilt in the browser — 15 trains, 14 coach interiors and five kinds of light at 60 fps, plus a station soundscape you can hear.",
    },
    {
      name: "Monsoon",
      url: "https://abhinav-prabhakar.github.io/Monsoon/",
      img: "monsoon",
      video: "monsoon",
      ratio: 1440 / 857,
      tags: ["Data", "Maps"],
      blurb:
        "A dark observatory for cyclones, cloud banks and flood country, drawn on a real, zoomable map of India with live tracks and forecast cones.",
    },
    {
      name: "Bengaluru Atlas",
      url: "https://abhinav-prabhakar.github.io/BengaluruAtlas/",
      img: "bengaluru",
      video: "bengaluru",
      ratio: 1440 / 900,
      tags: ["Cities", "Data"],
      blurb:
        "9,362 places and 206 trails behind one travel-time dial — the map circle grows, the list reorders, and the city argues with the clock.",
    },
    {
      name: "Spin",
      url: "https://abhinav-prabhakar.github.io/Spin/",
      img: "spin",
      video: "spin",
      ratio: 1440 / 900,
      tags: ["Music", "Community"],
      blurb:
        "One room, one song, same beat. Share a six-character link, drop in an MP3 or a URL, and every screen hears the same second through a ten-band equalizer.",
    },
    {
      name: "Aperture",
      url: "https://abhinav-prabhakar.github.io/Aperture/",
      img: "aperture",
      video: "aperture",
      ratio: 1440 / 900,
      tags: ["Design", "Developer"],
      blurb:
        "A copy-paste UI system for scientific software: 56 elements, 26 instruments and five whole workbenches, so the lab spends its time on the science.",
    },
    {
      name: "MLAtoms",
      url: "https://abhinav-prabhakar.github.io/MLAtoms/",
      img: "mlatoms",
      ratio: 1440 / 900,
      tags: ["AI", "Education"],
      blurb:
        "The periodic table of machine learning: one readable Python file per algorithm, every variant behind a switch, and a derivation that fits on a page.",
    },
    {
      name: "DoomForge",
      url: "https://abhinav-prabhakar.github.io/DoomForge/",
      img: "doomforge",
      video: "doomforge",
      ratio: 1440 / 900,
      tags: ["AI", "Games"],
      blurb:
        "A 2 M-parameter recurrent agent that explores unseen DOOM levels, fetches keys, opens locks and fights — deciding in 1.5 ms on a single CPU thread.",
    },
    {
      name: "QuestionSpace",
      url: "https://abhinav-prabhakar.github.io/QuestionSpace/",
      img: "questionspace",
      video: "questionspace",
      ratio: 1440 / 900,
      tags: ["Education", "Games"],
      blurb:
        "An illustrated space quiz where every question is a planet — answer it and the world inks itself into your chart for good; miss it and the signal keeps singing.",
    },
    {
      name: "Blanks",
      url: "https://abhinav-prabhakar.github.io/Blanks/",
      img: "blanks",
      video: "blanks",
      ratio: 1440 / 900,
      tags: ["Memory", "Education"],
      blurb:
        "We remember what we complete. One piece of a sentence or formula disappears, you type it back, and the deck stays offline — LaTeX and all.",
    },
    {
      name: "Kannada Library",
      url: "https://abhinav-prabhakar.github.io/KannadaLibrary/",
      img: "kannada",
      ratio: 1440 / 900,
      tags: ["Language", "Education"],
      blurb:
        "Five volumes from A1 to C1, five picture guides for Bangalore, and every word translated, romanised and glossed — 591 free pages.",
    },
    {
      name: "Prince Codex",
      url: "https://abhinav-prabhakar.github.io/PrinceCodex/",
      img: "princecodex",
      ratio: 1440 / 900,
      tags: ["Editorial", "Philosophy"],
      blurb:
        "A field manual for presence, capability and a life worth entering — 540 trials across 13 domains, each closed by proof rather than a deadline.",
    },
    {
      name: "LeetCode Rank",
      url: "https://abhinav-prabhakar.github.io/LeetCodeRankStudy/",
      img: "leetcoderank",
      video: "leetcoderank",
      ratio: 1440 / 900,
      tags: ["Data", "Education"],
      blurb:
        "243 live profiles, ranks 1–1,983, and the uncomfortable finding that contest rating barely tracks the problems people solve.",
    },
    {
      name: "Teacher",
      url: "https://teacher-ten-theta.vercel.app/",
      img: "teacher",
      video: "teacher",
      ratio: 1600 / 1200,
      tags: ["AI", "Education"],
      blurb:
        "A voice-only AI tutor that draws while it explains. One spoken question becomes a complete illustrated lesson, stroke by stroke.",
    },
    {
      name: "Coding Club",
      url: "https://abhinav-prabhakar.github.io/CodingClub/",
      img: "codingclub",
      video: "codingclub",
      ratio: 1600 / 900,
      tags: ["Community", "Web"],
      blurb:
        "The college coding club rebuilt as a Windows XP desktop you can boot, log into and explore — events in a calendar, the team in an IM window, the leaderboard in Task Manager.",
    },
    {
      name: "Mantle",
      url: null,
      img: "mantle",
      video: "mantle",
      ratio: 1600 / 1000,
      tags: ["3D", "Engineering"],
      blurb:
        "A physics-first digital twin of an oil well: the 3D diorama dolly-zooms flat while the same live well crystallises into a blueprint — steam, pump and reservoir as one system.",
    },
    {
      name: "Pantry",
      url: "https://pantry-lac-mu.vercel.app/",
      img: "pantry",
      video: "pantry",
      ratio: 1600 / 1000,
      tags: ["Health", "Data"],
      blurb:
        "Plan a week of food around your body, cook the whole thing in one afternoon, then follow all 49 nutrients down to the last microgram.",
    },
    {
      name: "JEE Tracker",
      url: "https://jeetracker-ten.vercel.app/",
      img: "jeetracker",
      ratio: 1440 / 1440,
      tags: ["Education", "Data"],
      blurb:
        "A quiet ledger of showing up: one hue, three subjects and a year of small squares for JEE prep.",
    },
    {
      name: "Chunky",
      url: "https://abhinav-prabhakar.github.io/Chunky/",
      img: "chunky",
      video: "chunky",
      ratio: 1554 / 1018,
      tags: ["Reading", "Education"],
      blurb:
        "RSVP word chunks, comprehension quizzes and stats that keep you honest. Read faster, then prove you understood it.",
    },
    {
      name: "Askēsis",
      url: "https://abhinav-prabhakar.github.io/Askesis/",
      img: "askesis",
      ratio: 1600 / 960,
      tags: ["Editorial", "Philosophy"],
      blurb:
        "A pocket library of philosophy set as one red poster and a single cream reading sheet. Six rooms, no feed, no autoplay.",
    },
    {
      name: "Cue",
      url: "https://abhinav-prabhakar.github.io/CueScreenWriter/",
      img: "cue",
      video: "cue",
      ratio: 1600 / 1000,
      tags: ["macOS", "Writing"],
      blurb:
        "A native Mac screenwriting app with a hand-built TextKit editor, a scene list that keeps score, and a desk lamp that follows the time of day.",
    },
    {
      name: "Gigwire",
      url: "https://abhinav-prabhakar.github.io/Gigwire/",
      img: "gigwire",
      video: "gigwire",
      ratio: 1440 / 1080,
      tags: ["Music", "Community"],
      blurb:
        "A handmade gig board for live music in India — rooms post the night, players send a one-sheet, everybody gets paid on the night.",
    },
    {
      name: "KeyChange",
      url: "https://abhinav-prabhakar.github.io/KeyChange/",
      img: "keychange",
      video: "keychange",
      ratio: 1600 / 1111,
      tags: ["Music", "macOS"],
      blurb:
        "Turns any MIDI piano into a keyboard. Play a letter, hit it harder for bold, tap soft for italic, and let chords fire whole words.",
    },
    {
      name: "Folio",
      url: "https://abhinav-prabhakar.github.io/Folio/",
      img: "folio",
      video: "folio",
      ratio: 2,
      tags: ["Books", "Education"],
      blurb:
        "Six photo-real hardcovers a day from a library of 1,300+ summaries, then a quiet recall quiz on what actually stuck.",
    },
    {
      name: "Metro Live",
      url: "https://abhinav-prabhakar.github.io/ProjectMetro/",
      img: "metro",
      video: "metro",
      ratio: 1440 / 900,
      tags: ["3D", "Cities"],
      blurb:
        "A real-time 3D tracker for the whole Hyderabad Metro network — 57 stations, 57 sets in service, and a city that switches on at night.",
    },
    {
      name: "PAO",
      url: "https://abhinav-prabhakar.github.io/PAO/",
      img: "pao",
      video: "pao",
      ratio: 1440 / 1000,
      tags: ["Memory", "Web"],
      blurb:
        "Turn digits into frames. Six digits become a person, an action and an object, drawn in ASCII for pi, phone numbers and birthdays.",
    },
    {
      name: "Justice Leagues",
      url: "https://abhinav-prabhakar.github.io/JusticeLeagues/",
      img: "justice",
      video: "justice",
      ratio: 1440 / 1000,
      tags: ["Civic", "Community"],
      blurb:
        "A local-first civic newspaper for citywide leagues, neighbourhood chapters, volunteer shifts and Justice Points.",
    },
    {
      name: "GitCode",
      url: "https://abhinav-prabhakar.github.io/GitCode/",
      img: "gitcode",
      video: "gitcode",
      ratio: 1440 / 900,
      tags: ["Developer", "Education"],
      blurb:
        "LeetCode for Git: recover lost commits, untangle merges, rebase shared branches and bisect regressions in the browser.",
    },
    {
      name: "AnttiCP",
      url: "https://abhinav-prabhakar.github.io/AnttiCP/",
      img: "antti",
      ratio: 1440 / 1080,
      tags: ["Education", "Editorial"],
      blurb:
        "Antti Laaksonen's Guide to Competitive Programming rebuilt as a place you can read and touch — 300+ hand-built diagrams.",
    },
    {
      name: "Jury",
      url: "https://abhinav-prabhakar.github.io/Jury/",
      img: "jury",
      ratio: 1500 / 1414,
      tags: ["AI", "Editorial"],
      blurb:
        "An AI judging panel for hackathons, set as a warm-paper editorial landing page with cinematic plates and a verdict.",
    },
    {
      name: "MaxWell",
      url: "https://max-well-tau.vercel.app",
      img: "maxwell",
      video: "maxwell",
      ratio: 1200 / 750,
      tags: ["Health", "AI"],
      blurb:
        "Triage-first care navigation for rural clinics: symptoms in, an urgency level out, the nearest place that can help, and a doctor-ready handoff.",
    },
    {
      name: "Cockpit",
      url: "https://abhinav-prabhakar.github.io/Cockpit/",
      img: "cockpit",
      video: "cockpit",
      ratio: 1600 / 900,
      tags: ["3D", "Simulation"],
      blurb:
        "A photoreal 3D fire dispatch desk that runs in the browser — seven live screens, a working joystick, a city of units and a radio that never stops.",
    },
    {
      name: "Vera",
      url: "https://abhinav-prabhakar.github.io/Vera/",
      img: "vera",
      video: "vera",
      ratio: 1600 / 1000,
      tags: ["Hardware", "3D"],
      blurb:
        "A real-time digital twin of a hydroponic greenhouse: 42 simulated sensors, ten pieces of equipment you can drive, and an ESP8266 that takes over when the browser closes.",
    },
    {
      name: "10,000 Hours",
      url: "https://abhinav-prabhakar.github.io/10k/",
      img: "tenk",
      ratio: 1440 / 814,
      tags: ["Editorial", "Practice"],
      blurb:
        "A long-form argument with the ten-thousand-hour myth, set as a scroll that admits the first week is loud and continuing is the actual work.",
    },
    {
      name: "Cellular Analysis",
      url: "https://abhinav-prabhakar.github.io/CellularAnalysis/",
      img: "cellular",
      video: "cellular",
      ratio: 1600 / 1616,
      tags: ["Engineering", "Education"],
      blurb:
        "Drag Eb/N₀ and watch QPSK, 16-QAM and 64-QAM constellations smear into noise, with BER curves and spectral efficiency reacting on the same page.",
    },
    {
      name: "Chessbook",
      url: "https://abhinav-prabhakar.github.io/Chessbook/",
      img: "chessbook",
      ratio: 1440 / 900,
      tags: ["Chess", "Learning"],
      blurb:
        "A local-first opening repertoire trainer — React, Express and SQLite on your own machine, with a move tree, drills and the landing page to match.",
    },
    {
      name: "CNP Department",
      url: "https://github.com/Abhinav-Prabhakar/CNPDepartment",
      img: "cnp",
      video: "cnp",
      ratio: 1600 / 1000,
      tags: ["Civic", "Community"],
      blurb:
        "One platform for a university's student-run clubs and GUIITAR projects — events, membership, funding and the paperwork in between.",
    },
    {
      name: "RakeMeter",
      url: "https://github.com/Abhinav-Prabhakar/RakeMeter",
      img: "rakemeeter",
      video: "rakemeeter",
      ratio: 1600 / 900,
      tags: ["Logistics", "Data"],
      blurb:
        "A coal rake gets seven free hours to unload. This meter runs in rupees, plans the wagons and audits the railway's demurrage bill.",
    },
    {
      name: "Habie",
      url: "https://abhinav-prabhakar.github.io/Habie/",
      img: "habie",
      video: "habie",
      ratio: 1600 / 1162,
      tags: ["Health", "Web"],
      blurb:
        "A habit tracker you grow like a garden: every habit is a plant, every logged day fills its ring, and a little 3D buddy cheers you on.",
    },
    {
      name: "Parlor",
      url: "https://abhinav-prabhakar.github.io/Parlor/",
      img: "parlor",
      video: "parlor",
      ratio: 1600 / 1142,
      tags: ["Data", "Commerce"],
      blurb:
        "A payments dashboard with executive KPIs, a funnel that shows exactly where checkout leaks, and charts you can interrogate instead of admire.",
    },
    {
      name: "Brew",
      url: "https://github.com/Abhinav-Prabhakar/Brew",
      img: "brew",
      video: "brew",
      ratio: 1600 / 1000,
      tags: ["AI", "Simulation"],
      blurb:
        "A cosy café that happens to be an ML system — a live digital twin where a learned manager decides what to prep, what to charge and what to rescue.",
    },
    {
      name: "Cellar",
      url: "https://abhinav-prabhakar.github.io/Cellar/",
      img: "cellar",
      video: "cellar",
      ratio: 1440 / 2008,
      tags: ["CLI", "Developer"],
      blurb:
        "Sixteen Homebrew command-line upgrades, each explained with a picture instead of a man page, behind a tiny fuzzy finder.",
    },
    {
      name: "Dock",
      url: "https://github.com/Abhinav-Prabhakar/Dock",
      img: "dock",
      ratio: 1600 / 1000,
      tags: ["AI", "Logistics"],
      blurb:
        "Dynamic pricing for container ships: a trained policy quotes counter-offers, a hash-chained ledger records every booking, settlement runs on-chain.",
    },
    {
      name: "Warden",
      url: "https://warden-eight-theta.vercel.app",
      img: "warden",
      video: "warden",
      ratio: 1600 / 894,
      tags: ["Health", "AI"],
      blurb:
        "Voice-first hospital operations for the ward — ask for a bed, a handover or a status and get an answer without leaving the patient.",
    },
    {
      name: "CampusGenie",
      url: "https://github.com/Abhinav-Prabhakar/CampusGenie",
      img: "campusgenie",
      ratio: 1012 / 1082,
      tags: ["AI", "Education"],
      blurb:
        "A governed conversational front door to a whole campus: events, clubs, labs and alumni pathways, with the sources shown.",
    },
    {
      name: "Meridian",
      url: "https://meridian-delta-rose.vercel.app/",
      img: "meridian",
      ratio: 1600 / 910,
      tags: ["Productivity", "Web"],
      blurb:
        "A calendar operating system: pull events out of every chat app, see the team's timelines side by side and find the hour that actually works.",
    },
    {
      name: "Papyrus",
      url: "https://github.com/Abhinav-Prabhakar/Papyrus",
      img: "papyrus",
      ratio: 1600 / 1038,
      tags: ["AI", "Education"],
      blurb:
        "Upload a PDF and get a quiz back in seconds — multiple choice, matching and short answer, charts and formulas included.",
    },
    {
      name: "Verge",
      url: "https://verge-sandy.vercel.app",
      img: "verge",
      video: "verge",
      ratio: 1600 / 886,
      tags: ["Civic", "Data"],
      blurb:
        "An AI-driven traffic operations platform: city-scale monitoring, incident detection and signal analytics in one console.",
    },
    {
      name: "NEC Definitions",
      url: "https://abhinav-prabhakar.github.io/NECDefinitions/",
      img: "nec",
      ratio: 1440 / 1000,
      tags: ["Education", "Trade"],
      blurb:
        "Electrical code definitions from the NEC, stripped to a sentence each and drilled until they stick.",
    },
    {
      name: "HVAC Definitions",
      url: "https://abhinav-prabhakar.github.io/HVACDefinitions/",
      img: "hvac",
      ratio: 1440 / 1000,
      tags: ["Education", "Trade"],
      blurb:
        "HVAC one-liners for the load, the duct and the refrigerant, in language a tech actually uses.",
    },
  ];

  const shot = (p) => `assets/projects/${p.img}.jpg`;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  document
    .querySelectorAll("[data-count]")
    .forEach((el) => (el.textContent = `${PROJECTS.length} projects`));

  const arrow = `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  /* Demo clips — README GIFs and recorded tours — are served as muted
     MP4 loops. They stay unloaded until a pointer lands on the tile. */
  const hoverVideo = (p) =>
    p.video
      ? `<video class="hovervid" src="assets/projects/video/${p.video}.mp4" muted loop playsinline preload="none" poster="${shot(
          p
        )}" aria-hidden="true"></video>`
      : "";

  function bindHoverVideo(root, selector) {
    const hostFor = (target) =>
      target instanceof Element ? target.closest(selector) : null;

    /* rewinding is held back until the clip has faded out, so the poster
       never has to snap over a video that is still on screen */
    const rewind = new WeakMap();

    root.addEventListener("pointerover", (event) => {
      const host = hostFor(event.target);
      if (!host) return;
      if (root.classList.contains("is-dragging")) return;
      const video = host.querySelector(".hovervid");
      if (!video || reduce.matches) return;
      const pending = rewind.get(video);
      if (pending) {
        clearTimeout(pending);
        rewind.delete(video);
      }
      host.classList.add("is-playing");
      const played = video.play();
      if (played && played.catch) played.catch(() => {});
    });

    root.addEventListener("pointerout", (event) => {
      const host = hostFor(event.target);
      if (!host) return;
      if (
        event.relatedTarget instanceof Node &&
        host.contains(event.relatedTarget)
      )
        return;
      const video = host.querySelector(".hovervid");
      if (!video) return;
      host.classList.remove("is-playing");
      video.pause();
      clearTimeout(rewind.get(video));
      rewind.set(
        video,
        setTimeout(() => {
          video.currentTime = 0;
          rewind.delete(video);
        }, 280)
      );
    });
  }

  const sheet = document.querySelector("[data-sheet]");
  if (!sheet) return;

  const hosts = Array.from(sheet.querySelectorAll("[data-lane]"));
  if (hosts.length !== 3) return;

  /* tiles are sized from the row they sit in, so three rows always fill the
     screen; the lane's padding is not part of the tile */
  const sizeRows = () => {
    const style = getComputedStyle(hosts[0]);
    const pad = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
    const h = hosts[0].getBoundingClientRect().height - pad;
    if (h > 40) sheet.style.setProperty("--row-h", `${h.toFixed(1)}px`);
  };

  const tileHTML = (list) =>
    list
      .map((p) => {
        const inner = `
            <span class="tile__shot"><img src="${shot(
              p
            )}" alt="" width="1200" height="750" loading="lazy" decoding="async" draggable="false">${hoverVideo(
          p
        )}</span>
            <span class="tile__name">${p.name}${
          p.url ? `<span class="tile__arrow">${arrow}</span>` : ""
        }</span>`;
        const wrap = p.url
          ? `<a class="tile__link" href="${p.url}" target="_blank" rel="noopener" draggable="false" aria-label="${p.name} — opens in a new tab">${inner}</a>`
          : `<div class="tile__link">${inner}</div>`;

        return `
        <li class="tile">${wrap}</li>`;
      })
      .join("");

  const lanes = [];
  let running = false;
  let previous = 0;

  function frame(now) {
    let dt = (now - previous) / 1000;
    previous = now;
    if (!(dt > 0)) dt = 0.016;
    dt = Math.min(dt, 0.05);

    let alive = false;

    for (const t of lanes) {
      if (!t.visible || !t.w || reduce.matches) continue;

      /* a held belt does not drift; the pointer paints it directly */
      if (t.dragging) {
        t.vel = 0;
        continue;
      }

      const goal = t.paused ? 0 : t.speed;
      t.vel += (goal - t.vel) * (1 - Math.exp(-dt * 5));
      if (t.paused && t.vel < 0.05) t.vel = 0;
      if (t.vel > 0.05) alive = true;

      /* the throw is a decaying velocity of its own, so a flick never
         fights the idle drift; it fades and hands the belt back */
      if (Math.abs(t.throwVel) > 1) alive = true;
      t.throwVel *= Math.exp(-dt * 2.2);
      if (Math.abs(t.throwVel) < 1) t.throwVel = 0;

      t.x += (t.throwVel - t.vel * t.dir) * dt;
      t.x = wrapIn(t.x, t.w, t.dir);
      t.track.style.transform = `translate3d(${t.x.toFixed(2)}px, 0, 0)`;
    }

    if (alive) requestAnimationFrame(frame);
    else running = false;
  }

  const nudge = () => {
    if (running || reduce.matches) return;
    running = true;
    previous = performance.now();
    requestAnimationFrame(frame);
  };

  /* one group's width, wrapped so the belt is endless in either direction */
  const wrapIn = (value, width, dir) => {
    if (!width) return value;
    if (dir > 0) {
      while (value <= -width) value += width;
      while (value >= 0) value -= width;
    } else {
      while (value >= 0) value -= width;
      while (value <= -width) value += width;
    }
    return value;
  };

  function centerOn(t, tile) {
    if (!t.w) return;
    const view = t.host.getBoundingClientRect();
    const box = tile.getBoundingClientRect();
    t.x += view.left + view.width / 2 - (box.left + box.width / 2);
    t.track.style.transform = `translate3d(${t.x.toFixed(2)}px, 0, 0)`;
  }

  function makeLane(host, { speed, dir = 1, start = 0, html }) {
    const track = document.createElement("div");
    track.className = "tick";
    track.innerHTML = `<ul class="tick__group">${html}</ul>`;

    const group = track.firstElementChild;
    const clone = group.cloneNode(true);
    clone.classList.add("is-clone");
    clone.setAttribute("aria-hidden", "true");
    clone.querySelectorAll("a").forEach((a) => (a.tabIndex = -1));
    track.append(clone);
    host.append(track);

    const t = {
      host,
      track,
      group,
      x: 0,
      w: 0,
      speed,
      dir,
      vel: 0,
      throwVel: 0,
      dragging: false,
      paused: false,
      visible: true,
      start,
      measured: false,
    };
    lanes.push(t);

    /* ---- drag ----
       The strip behaves like a belt: a finger takes hold of it and it
       tracks the pointer one-to-one, then carries the velocity of the
       release until friction spends it and the idle drift resumes.
       Capture is taken only after the gesture is unmistakably
       horizontal, so a plain click still reaches the link and a
       vertical swipe still scrolls the page. */
    let grab = null;
    let swallowClickUntil = 0;

    const dragStart = (event) => {
      if (reduce.matches || event.button !== 0 || !event.isPrimary) return;
      if (!t.w) return;
      grab = {
        id: event.pointerId,
        originX: event.clientX,
        originY: event.clientY,
        x: event.clientX,
        time: event.timeStamp,
        vel: 0,
        moved: false,
      };
      /* taking hold of a moving belt stops it dead */
      t.throwVel = 0;
    };

    const dragMove = (event) => {
      if (!grab || event.pointerId !== grab.id) return;

      const dxTotal = event.clientX - grab.originX;
      const dyTotal = event.clientY - grab.originY;

      if (!grab.moved) {
        if (Math.abs(dxTotal) < 5) return;
        /* mostly vertical: this gesture belongs to the page */
        if (Math.abs(dxTotal) <= Math.abs(dyTotal)) {
          grab = null;
          return;
        }

        grab.moved = true;
        t.dragging = true;
        t.vel = 0;
        host.classList.add("is-dragging");
        sheet.classList.add("is-dragging");
        try {
          host.setPointerCapture(event.pointerId);
        } catch (err) {}

        /* a clip should not keep playing under the hand that is dragging */
        sheet
          .querySelectorAll(".is-playing")
          .forEach((el) => el.classList.remove("is-playing"));
        sheet.querySelectorAll(".hovervid").forEach((video) => video.pause());
      }

      const dt = Math.max(8, event.timeStamp - grab.time) / 1000;
      const dx = event.clientX - grab.x;
      grab.time = event.timeStamp;
      grab.x = event.clientX;

      t.x = wrapIn(t.x + dx, t.w, t.dir);
      t.track.style.transform = `translate3d(${t.x.toFixed(2)}px, 0, 0)`;

      /* exponential average: the last flick wins, pointer jitter does not */
      grab.vel = grab.vel * 0.6 + (dx / dt) * 0.4;
    };

    const dragEnd = (event) => {
      if (!grab || event.pointerId !== grab.id) return;
      const moved = grab.moved;
      /* a pointer that rested before lifting has nothing left to throw */
      const stale = event.timeStamp - grab.time > 90;
      const velocity = grab.vel;
      grab = null;
      if (!moved) return;

      t.dragging = false;
      t.throwVel =
        event.type === "pointercancel" || stale
          ? 0
          : Math.min(2800, Math.max(-2800, velocity));
      /* the release still produces a click on the tile it started over */
      swallowClickUntil = performance.now() + 120;
      host.classList.remove("is-dragging");
      sheet.classList.remove("is-dragging");
      nudge();
    };

    host.addEventListener("pointerdown", dragStart);
    host.addEventListener("pointermove", dragMove);
    host.addEventListener("pointerup", dragEnd);
    host.addEventListener("pointercancel", dragEnd);

    /* a window that loses focus mid-drag must not leave the belt stuck */
    window.addEventListener("blur", () => {
      if (!grab && !t.dragging) return;
      grab = null;
      t.dragging = false;
      t.throwVel = 0;
      host.classList.remove("is-dragging");
      sheet.classList.remove("is-dragging");
    });

    host.addEventListener(
      "click",
      (event) => {
        if (performance.now() > swallowClickUntil) return;
        event.preventDefault();
        event.stopPropagation();
      },
      true
    );

    host.addEventListener("dragstart", (event) => {
      if (t.dragging || grab) event.preventDefault();
    });

    const measure = () => {
      t.w = t.group.getBoundingClientRect().width;
      if (!t.measured && t.w) {
        /* The start offset only exists to de-phase the lanes; a
           scrollable (reduced-motion) lane begins at its first item. */
        t.x = reduce.matches ? 0 : -t.w * t.start;
        t.measured = true;
        t.track.style.transform = `translate3d(${t.x.toFixed(2)}px, 0, 0)`;
      }
    };

    host.addEventListener("pointerenter", () => {
      t.paused = true;
    });
    host.addEventListener("pointerleave", () => {
      t.paused = false;
      nudge();
    });

    /* Keyboard focus stops the lane and brings the tile into view — but
       only keyboard focus. A pointer press also focuses the tile, and
       centring on that would slide the belt out from under the hand. */
    host.addEventListener("focusin", (event) => {
      t.paused = true;
      if (!event.target.matches(":focus-visible")) return;
      const tile = event.target.closest(".tile");
      if (tile) centerOn(t, tile);
    });
    host.addEventListener("focusout", (event) => {
      if (host.contains(event.relatedTarget)) return;
      t.paused = false;
      nudge();
    });

    measure();

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        ([entry]) => {
          t.visible = entry.isIntersecting;
          if (t.visible) nudge();
        },
        { rootMargin: "140px 0px" }
      ).observe(host);
    }

    if ("ResizeObserver" in window) {
      new ResizeObserver(measure).observe(group);
    }

    return t;
  }

  /* Deal the projects across the three lanes so every row opens with
     the newest work, rather than stacking it all in the first row. */
  const dealt = [0, 1, 2].map((lane) =>
    PROJECTS.filter((_, i) => i % 3 === lane)
  );

  makeLane(hosts[0], {
    speed: 34,
    dir: 1,
    start: 0,
    html: tileHTML(dealt[0]),
  });

  makeLane(hosts[1], {
    speed: 25,
    dir: 1,
    start: 0,
    html: tileHTML(dealt[1]),
  });

  makeLane(hosts[2], {
    speed: 29,
    dir: 1,
    start: 0,
    html: tileHTML(dealt[2]),
  });

  sizeRows();
  if ("ResizeObserver" in window) {
    new ResizeObserver(sizeRows).observe(hosts[0]);
  }

  bindHoverVideo(sheet, ".tile");

  const remeasure = () => {
    for (const t of lanes) {
      t.w = t.group.getBoundingClientRect().width;
    }
  };

  window.addEventListener("resize", remeasure);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(remeasure);
  }

  if (!reduce.matches) nudge();
})();
