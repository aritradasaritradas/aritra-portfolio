/* =====================================================================
   ARITRA DAS · PORTFOLIO CONTENT
   ---------------------------------------------------------------------
   Everything the site shows lives in this one file. Add entries here and
   the page redraws itself; the design never needs touching.

   HOW TO ADD THINGS
   • New role or big step      → add a tile to JOURNEY and a row to EXPERIENCE (move current:true to the newest)
   • New project               → add to PROJECTS with size:"major" or size:"minor"
   • New award / certificate   → add badge:"…" to the matching JOURNEY tile
   • New photo                 → upload images/<name>.jpg and set img:"<name>"
   • Change updated: below whenever you edit.
   ===================================================================== */

window.PROFILE = {
  updated: "Nov 2026",

  profile: {
    name: "Aritra Das",
    role: "HR Business Partner",
    org: "Times Internet",
    tagline: "Human-centred HR, built with data and AI.",
    bio: "HR Business Partner at Times Internet, steering people decisions for 300+ employees across 8 international and emerging businesses. I bring design thinking, data and AI to HR so it is trusted by leaders, felt by employees and measured in business impact.",
    /* Organisations worked, interned or delivered projects with (shown as chips) */
    orgs: ["Times Internet (The Times Group)", "IIM Ranchi", "TVS Supply Chain Solutions", "Vesuvius India", "ILS Hospitals", "Spandan Hospital", "Darwinbox Academy"],
    links: {
      linkedin: "https://www.linkedin.com/in/aritra-das101",
      medium: "https://medium.com/@aritradasaritradas",
      email: "aritra.das24h@iimranchi.ac.in",
      phone: "+91 74493 45954"
    },
    cv: "cv/Aritra_Das_CV.pdf"
  },

  /* "{projects}" and "{experience}" are filled in automatically */
  /* Headline numbers. Breakdowns for experience and projects are calculated automatically. */
  stats: {
    employees: { n: "300+", label: "employees I partner for", detail: "Across 8 international and emerging business units at Times Internet" },
    bus: { n: "8", label: "business units across 4 sectors", sectors: ["Fintech", "Sports", "Enterprise", "NRI"] }
  },

  /* What I do now: shown in full near the top of the profile */
  WHAT_I_DO: [
    { k: "Partner with business leaders", t: "HRBP for 8 international and emerging BUs across Fintech, Sports, Enterprise and NRI, covering 300+ employees.",
      pts: ["AOP manpower and wage-cost planning", "Month-on-month headcount and people-cost tracking against revenue"] },
    { k: "Run the talent lifecycle", t: "People-centric decisions from first conversation to exit.",
      pts: ["PIP, exit and retention cases", "TNA-led L&D, rewards and recognition, engagement", "Goal-setting through 1-on-1 connects"] },
    { k: "Architect roles with AI", t: "Org design grounded in the work people actually do.",
      pts: ["Role-wise atomic task inventory: process, activity, task, validated by employees", "JD Intelligence, Career Ladders and a Span of Control prototype"] },
    { k: "Turn HR data into decisions", t: "Dashboards and tools that give leaders a clear view.",
      pts: ["Productivity dashboards for Tech, Sales and CS", "HR Connect App turning connects into tracked actions", "HRBP and BU dashboards for leadership"] }
  ],

  /* Career journey, oldest first. type: work | internship | education | project
     badge: an award or certification earned in that step (optional) */
  JOURNEY: [
    { when: "2018 – 2021", type: "education", role: "BBM, Hospital Management", org: "Paramedical College Durgapur",
      line: "Learned how hospitals run, and led the sports committee." },
    { when: "Sep 2020 – Feb 2021", type: "internship", role: "Trainee Coordinator", org: "Spandan Hospital, Kolkata",
      line: "Supported 450+ COVID-19 patients, allocating oxygen and ICU beds." },
    { when: "Aug 2021 – Jan 2023", type: "work", role: "Operations Executive", org: "ILS Hospitals, Kolkata",
      line: "Patient base +20%, discharge time −15%, 90+ insurance claims a quarter.", badge: "Most Promising Operations Staff, 2021" },
    { when: "Feb – Aug 2023", type: "internship", role: "Human Resources Intern", org: "Vesuvius India",
      line: "Built a leave and overtime system for 54 sites and 4 plants." },
    { when: "2024 – 2026", type: "education", role: "MBA, Human Resource Management", org: "IIM Ranchi",
      line: "HiRe club member and RUSH fest operations team.", badge: "Darwinbox certified practitioner, 2024" },
    { when: "Apr – May 2025", type: "internship", role: "HR Transformation Intern", org: "Times Internet",
      line: "Seven HR builds: pre-onboarding, career lattice, KSAO role maps and more." },
    { when: "2025", type: "project", role: "INVERSIFY, reverse mentoring", org: "TVS Supply Chain Solutions",
      line: "Programme design, SOPs and a 6-week implementation roadmap." },
    { when: "Apr 2026 – now", type: "work", role: "HR Business Partner", org: "Times Internet", current: true,
      line: "8 BUs, 300+ employees, and AI-led HR transformation." }
  ],

  /* Experience breakdown. Months are counted from start and end (end:"present" keeps counting). */
  EXPERIENCE: [
    { cat: "Work experience", org: "Times Internet Ltd", role: "HR Business Partner", start: "2026-04", end: "present" },
    { cat: "Work experience", org: "ILS Hospitals", role: "Operations Executive", start: "2021-08", end: "2023-01" },
    { cat: "Internship", org: "Times Internet Ltd", role: "HR Transformation", start: "2025-04", end: "2025-05" },
    { cat: "Internship", org: "Vesuvius India Ltd", role: "Human Resources", start: "2023-02", end: "2023-08" },
    { cat: "Internship", org: "Spandan Hospital", role: "Trainee Coordinator", start: "2020-09", end: "2021-02" },
    { cat: "Volunteering", org: "Anahat", role: "NGO volunteer", ongoing: true },
    { cat: "Volunteering", org: "Hope Foundation", role: "NGO volunteer", ongoing: true },
    { cat: "Volunteering", org: "Project Smile", role: "Personal initiative", ongoing: true }
  ],

  /* KSAs: knowledge, skills, abilities */
  KSA: {
    Knowledge: ["HR business partnering", "Workforce and AOP planning", "Role architecture and job analysis (KSAO)", "Employee relations and PIP", "L&D needs analysis", "Onboarding design", "Hospital operations"],
    Skills: ["Power BI", "Darwinbox (certified)", "MS Office and Excel", "HR dashboards and analytics", "AI prototyping", "Canva"],
    Abilities: ["Stakeholder management", "Negotiation", "Design thinking", "Multi-touchpoint analysis", "Creative problem-solving", "Calm under pressure"]
  },

  /* Beyond work */
  OUTDOORS: [
    { title: "Trekking", sub: "Snowfields and high passes in the Himalaya", img: "trekking", big: true },
    { title: "People on the trail", sub: "The families who welcome you are the best part of any hike", img: "village" },
    { title: "Rock climbing", sub: "Certified climber, Indiahikes expedition at Ayodhya Hills, December 2021" }
  ],
  /* NGO work and personal initiatives */
  COMMUNITY: [
    { k: "NGO volunteer", title: "Anahat and Hope Foundation", text: "Organising and running community camps with both NGOs, together reaching 1,000+ beneficiaries.", lead: true },
    { k: "Camp", title: "Education camps", text: "Learning sessions and study support for children from underprivileged communities." },
    { k: "Camp", title: "Health check-up camps", text: "Free health check-ups for families with limited access to care." },
    { k: "Drive", title: "Tree plantation drives", text: "Planting drives for greener neighbourhoods and campuses." },
    { k: "Frontline, 2020–21", title: "COVID-19 ward", text: "Coordinated care for 450+ in-patients when every resource was scarce." }
  ],
  SMILE: {
    title: "Project Smile",
    k: "Personal initiative",
    text: "My own initiative: I personally visit old-age homes and children's welfare homes to spend time with the people who live there.",
    parts: [["Old-age homes","Conversations, companionship and celebrating birthdays and festivals with residents"],["Children's welfare homes","Time with the children, small celebrations and help with everyday essentials"]]
  },
  writing: { about: "Reflective essays and poems on identity, resilience and the quiet parts of life." },

  /* Projects. Shown in this order. size: major | minor. feat: true makes it the wide flagship card. */
  PROJECTS: [
    { id:"hrbp-portal", year:2026, size:"major", feat:true, status:"Live", shots:3, kicker:"Flagship · HR Intelligence Hub", where:"Times Internet",
      title:"One-Stop HRBP Portal · HR Intelligence Hub",
      short:"A live people-analytics portal for HRBPs: one scorecard, deep-dive modules, self-service reports and compliance tracking across 8 business units.",
      problem:"Headcount, attrition, joinings and payroll lived in separate reports with different definitions, so every leadership review started with manual data pulls and debates about whose numbers were right.",
      solves:"Workforce metrics sync automatically from the HR dashboard. HRBPs filter any business unit in one click, export their own reports and jump anywhere with Ctrl + K, instead of waiting on data requests or rebuilding decks.",
      impact:"One trusted, live view of people metrics for 8 business units, with the same definitions for every HRBP.",
      modules:[
        ["Executive scorecard","Headcount, annualised attrition, exits, joinings, net change and average exit tenure, with YTD trend charts"],
        ["Workforce and D&I","On-roll distribution by business unit, gender ratios and department structure"],
        ["Attrition diagnostics","Voluntary vs involuntary exits and early-tenure risk buckets (0–12 and 12–36 months)"],
        ["Payroll and cost","Run-rate, new-hire CTC impact, exit cost release and budget use by business unit"],
        ["Self-service tools","People search, custom report builder with CSV/XLSX export, and a Ctrl + K command palette"],
        ["Compliance","POSH 2026 completion tracking and governance audit readiness"]
      ],
      stakeholders:[["BU leaders","Live people scorecard for their unit"],["HRBPs","Self-service data instead of manual pulls"],["HR leadership and compliance","Standard metric definitions and POSH audit readiness"]] },
    { id:"jd-genie", year:2026, size:"major", status:"Live", kicker:"AI · Role architecture", where:"Times Internet, People Tech",
      title:"JD Genie",
      short:"An AI generator that designs a function's career ladder and writes a fully mapped JD for every level.",
      problem:"Writing JDs level by level for a whole function was slow and inconsistent, and the results rarely matched the company's career ladders.",
      solves:"Produces a complete, ladder-aligned JD framework for every level in one pass: layers, track mapping, responsibilities, KPIs, skills, decision scope and progression. Days of drafting and back-and-forth become minutes.",
      impact:"Consistent role design across functions, ready to hire and grow against.",
      stakeholders:[["Hiring managers and TA","Consistent JDs ready to hire against"],["HRBPs and org design","Layers grounded in scope, scale and complexity"],["Employees","A clear progression path at every level"]] },
    { id:"policy-centre", year:2026, size:"major", status:"Live", kicker:"AI · Policy and compliance", where:"Times Internet (Abound, TClub)",
      title:"International and National Policy Centre",
      short:"One portal for HR policies, employee records and compliance deadlines across 7 locations and multiple businesses.",
      problem:"Policies sat in scattered files that differed by country and business, employees kept emailing HR for answers, and deadlines and contract expiries were tracked by hand.",
      solves:"Employees get cited answers themselves instead of emailing HR. Compliance deadlines and contract expiries are tracked and reminded automatically instead of in spreadsheets.",
      impact:"Fewer repeat HR queries, faster answers and no missed deadline or expiry.",
      stakeholders:[["Employees","Instant answers for their location and business"],["HR team","Fewer repeat queries and automatic reminders"],["Leadership and compliance","Audit trail and policy health at a glance"]] }
    /* Add a project: { id:"…", year:2027, size:"major", status:"Live", kicker:"…", where:"…", title:"…", short:"…", problem:"…", solves:"…", impact:"…", stakeholders:[["Who","What they gain"]] }
       Screenshots: upload images/project-<id>-1.jpg and images/project-<id>-2.jpg */
  ],

  /* Medium posts, newest first. w = the word shown on the cover. */
  POSTS: [
    { w:"Venom", title:"I conquered the venom, only a whisper of wings killed me", topic:"Poetry", date:"16 Aug 2026", slug:"i-conquered-the-venom-only-a-whisper-of-wings-killed-me-7090931218f0",
      excerpt:"A poem about a love that was never mine to keep, carried as a flame rather than a scar." },
    { w:"Boundless", title:"Boundless Becoming", topic:"Life", date:"13 Aug 2026", slug:"boundless-becoming-5ddb64a2ccc0",
      excerpt:"On the quiet cost of always explaining yourself, and the moment you finally draw a boundary." },
    { w:"Tat Tvam Asi", title:"“Tat — Tvam — Asi”: a radical statement of identity", topic:"Philosophy", date:"13 Jul 2026", slug:"tat-tvam-asi-a-radical-statement-of-identity-53937599135b",
      excerpt:"What if the deepest truth refuses to pick between logic and mysticism, or mind and heart?" },
    { w:"Success", title:"Success looks different in my head", topic:"Life", date:"29 Jun 2026", slug:"inside-the-noise-looking-out-3bb8549ce973",
      excerpt:"Finding the curious, weather-watching self that schedules and corporate jargon buried." },
    { w:"Staging", title:"Living vs Staging act", topic:"Life", date:"20 Jun 2026", slug:"living-vs-staging-act-de1210042d20",
      excerpt:"Why loneliness may come less from being alone and more from living life as a performance for screens." },
    { w:"Silence", title:"Silence | Faith | Joy", topic:"Life", date:"24 May 2026", slug:"silence-faith-joy-83813628a2bb",
      excerpt:"Re-reading inner quiet after setbacks: not emptiness, but chaos that has finally settled." },
    { w:"Liberation", title:"Liberation", topic:"Philosophy", date:"13 Aug 2025", slug:"liberation-d63069781fc2",
      excerpt:"The pull between connection and disappearing, seen through Shaiva ideas of energy and stillness." },
    { w:"Contentment", title:"Contentment", topic:"Life", date:"18 May 2025", slug:"contentment-15e8ef287622",
      excerpt:"A case for being at peace with what you have while staying curious about everything else." },
    { w:"Resilience", title:"Resilience in Motion", topic:"Society", date:"1 Dec 2024", slug:"on-an-empty-road-three-women-walk-with-quiet-determination-balancing-heavy-loads-on-their-heads-73e78a171746",
      excerpt:"Three women carrying loads on an empty road, and the unseen labour that progress rests on." },
    { w:"Dreaming", title:"Is dreaming a sin?", topic:"Life", date:"6 Sep 2024", slug:"is-dreaming-a-sin-25e422641e89",
      excerpt:"Holding on to gratitude in hard times, and growing through adversity instead of being stopped by it." }
  ]
};
