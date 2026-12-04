/* All site content lives here. Sample projects: fictional clients, illustrative metrics. */
const LINKS = { linkedin: "https://www.linkedin.com/in/your-handle", email: "hello@inescalloway.example" };

const PROFILE = {
  name: "Ines Calloway",
  role: "GTM & B2B marketing strategist",
  headline: "Launches that land with the people who sign the contract.",
  intro: "I plan and run go-to-market for B2B software companies: who to sell to, what to say, and where to say it. Nine years across Series A to pre-IPO, from category creation to enterprise expansion.",
  bio: "I started in demand generation and moved upstream to positioning and launch strategy after watching good products lose to clearer messaging. I work with founders and product leaders to turn a product into a market position, and a position into a campaign sales will actually use.",
  skills: ["Go-to-market strategy", "Positioning & messaging", "ICP & segmentation", "Competitive intelligence", "ABM & LinkedIn campaigns", "Launch planning", "Sales enablement", "Pitch deck narrative"],
  tools: ["HubSpot", "Salesforce", "LinkedIn Campaign Manager", "6sense", "Gong", "Figma", "Notion", "Looker Studio"],
};

const PROJECTS = [
  {
    slug: "lattice-ledger", name: "Lattice Ledger", cat: "Fintech SaaS launch", year: 2025, accent: "#7c8cff",
    line: "Accounts-payable automation for mid-market finance teams",
    overview: "Lattice Ledger automates invoice capture, approval and payment for finance teams of 5 to 40 people. I led the go-to-market for its first public launch, from positioning to the first 90 days of pipeline.",
    problem: "The product was feature-complete but sold as “AP automation,” a crowded category where buyers compared price per invoice. Sales cycles ran 5 months and 60% of demos stalled at the CFO.",
    audience: "Primary: Controllers and VPs of Finance at 200 to 2,000 person companies running NetSuite or Sage Intacct. Secondary: CFOs as economic buyer; AP managers as champions.",
    strategy: ["Reframed the category from “AP automation” to “month-end close,” the problem the CFO is measured on.", "Built three ICP tiers by ERP and invoice volume; focused outbound on Tier 1 only.", "Sequenced launch: 6-week private preview, customer proof, then public launch with a webinar and LinkedIn ABM.", "Gave sales a CFO-specific objection guide and a one-page business case calculator."],
    creative: "A ledger metaphor: ruled lines, tabular numerals and a single indigo accent. Headlines read like accounting entries resolved (“Accrued, approved, closed”). No stock photos; product UI and real numbers only.",
    deliverables: ["Positioning document & messaging framework", "18-slide investor and customer deck", "Product one-pager", "LinkedIn ABM campaign (3 waves, 12 assets)", "Launch webinar and follow-up nurture (5 emails)"],
    kpis: [["142", "qualified opportunities in 90 days"], ["38%", "demo-to-pipeline conversion, up from 21%"], ["$2.1M", "pipeline sourced by launch campaign"], ["-34%", "sales cycle length"]],
    headline: "Close the month before the month closes you.",
    post: "Your team spends 4 days a month chasing approvals that should take 4 hours.\n\nWe talked to 60 controllers. The pattern was the same: invoices stall in inboxes, accruals get guessed, close slips.\n\nLattice Ledger routes every invoice to the right approver, posts to your ERP, and gives you a close checklist that updates itself.\n\nSee a 20-minute walkthrough built around your close calendar.",
    features: [["Touchless capture", "Invoices from email, EDI or upload are coded to GL accounts with 96% accuracy."], ["Approval routing", "Rules by amount, vendor, or department. Approvers act from Slack or email."], ["Live accruals", "Open commitments post to the ledger daily, not at month-end."], ["ERP-native sync", "Two-way sync with NetSuite and Sage Intacct. No CSV uploads."]],
    benefits: ["Close in 4 days, not 9", "Cut invoice handling cost by 62%", "Audit trail on every approval"],
    slides: [["Month-end close is a bet every finance team loses", "The average mid-market close takes 9 days. 70% of the delay is invoices waiting on someone."], ["Market: 41,000 mid-market finance teams", "$3.8B serviceable market in North America running cloud ERPs with manual AP."], ["Product: invoice to ledger, no hands", "Capture, code, route, approve, post. One workflow with a full audit trail."], ["Proof: 11 design partners, 9 days to 4", "Median close time across design partners after 60 days on Lattice Ledger."], ["Go-to-market: sell the close, not the invoice", "ICP-tiered outbound, CFO-led ABM, and a self-serve ROI calculator."], ["The ask", "$8M Series A to scale to 3 ERPs and a 14-person sales team."]],
  },
  {
    slug: "northwind-observe", name: "Northwind Observe", cat: "LinkedIn ABM campaign", year: 2025, accent: "#e0a847",
    line: "Observability platform for platform engineering teams",
    overview: "Northwind Observe is an observability platform priced on hosts, not data volume. I built a 120-account LinkedIn ABM program to win platform engineering leaders away from usage-based incumbents.",
    problem: "Engineering leaders distrusted vendor content and ignored gated assets. Paid LinkedIn had a 0.4% CTR and 3 sales meetings in a quarter.",
    audience: "VPs of Engineering and Heads of Platform at 500 to 5,000 person software companies with $1M+ annual observability spend.",
    strategy: ["Replaced product ads with an engineer-written “bill shock” series using anonymized real invoices.", "Split 120 target accounts into three waves by renewal date of the incumbent.", "Used founder and customer voices over brand voice; thought-leadership first, offer second.", "Connected ad engagement to SDR outreach through a 48-hour follow-up rule."],
    creative: "Terminal-honest: monospaced figures, dark panels, amber alerts. Every ad leads with a number from a real bill, then a plain sentence. Zero buzzwords.",
    deliverables: ["ABM account selection model", "36 LinkedIn ad variants (single image, document, video)", "12 founder-led thought-leadership posts", "SDR follow-up sequence", "Weekly account engagement dashboard"],
    kpis: [["4.6%", "average CTR, up from 0.4%"], ["31", "sales meetings from 120 accounts"], ["$1.4M", "influenced pipeline in 2 quarters"], ["9", "target accounts moved to evaluation"]],
    headline: "Your observability bill went up 40%. Your uptime didn’t.",
    post: "Last quarter a customer showed us their observability invoice: $212,000, up 40% from the year before.\n\nTheir traffic grew 6%.\n\nUsage-based pricing turns every new log line into a budget conversation. We price on hosts. You know the bill before the incident.\n\nWe put the math in a one-page comparison. No form.",
    features: [["Host-based pricing", "Predictable cost: unlimited logs, metrics and traces per host."], ["One query language", "Search logs, metrics and traces in a single interface."], ["Alert noise control", "Grouped alerts cut paging volume by 58% on average."], ["Open standards", "OpenTelemetry-native. No proprietary agents to lock you in."]],
    benefits: ["Fixed, forecastable spend", "Faster incident triage", "No vendor lock-in"],
    slides: [["Observability costs grow faster than the systems they watch", "Median spend rose 31% a year while infrastructure grew 12%."], ["The incumbent model punishes growth", "Per-GB pricing means more logging, more risk, more invoice."], ["Northwind: price by host, observe everything", "Unlimited telemetry per host with OpenTelemetry-native ingestion."], ["Targeting: 120 accounts, three waves", "Timed to incumbent renewal windows; engineer voice, no gated assets."], ["Results after two quarters", "4.6% CTR, 31 meetings, $1.4M influenced pipeline."]],
  },
  {
    slug: "kiln-2", name: "Kiln 2.0", cat: "Product announcement", year: 2026, accent: "#58c4a4",
    line: "Data pipeline platform for analytics engineers",
    overview: "Kiln 2.0 introduced pipeline testing and lineage to an established data transformation tool. I ran the announcement campaign and its lead-generation program for the analytics engineering community.",
    problem: "Kiln was known as a scheduler. Version 2.0 shipped features that competed with larger platforms, but the market still saw a small utility and the release got 40 sign-ups in its first week of past launches.",
    audience: "Analytics engineers and data team leads at 100 to 1,000 person companies; data directors as budget holders.",
    strategy: ["Positioned 2.0 as “the first pipeline you can trust,” leading with tests and lineage.", "Seeded the release with 25 community practitioners before launch day.", "Built a free pipeline health checker as the lead-generation hook.", "Coordinated a 10-day announcement: teaser, launch, deep-dive, customer story, office hours."],
    creative: "Craft and kiln imagery rendered as clean line diagrams: pipelines as glowing seams. Mint on near-black, with a calm, engineer-to-engineer voice.",
    deliverables: ["Launch narrative and press kit", "Changelog-style launch page", "Pipeline health checker (lead magnet)", "10-day social and email sequence", "Community seeding kit"],
    kpis: [["2,900", "sign-ups in launch week (72x prior)"], ["1,140", "health-checker completions"], ["19%", "free-to-trial conversion"], ["62", "inbound sales-qualified leads"]],
    headline: "The first pipeline you can trust.",
    post: "Kiln 2.0 is live.\n\nEvery model now ships with tests. Every column has lineage. When a number changes on a dashboard, you can see why in under a minute.\n\nWe built it with 25 analytics engineers who were tired of finding out from their CFO.\n\nRun the free health checker on your own project.",
    features: [["Built-in tests", "Define expectations once; Kiln runs them on every build."], ["Column-level lineage", "Trace any metric back to its source tables."], ["Smart scheduling", "Run only what changed, cutting warehouse cost by 41%."], ["Git-native", "Review pipeline changes in pull requests, with diffs on data."]],
    benefits: ["Catch broken data before dashboards do", "Cut warehouse compute", "Ship with confidence"],
    slides: [["Data teams find out last", "Bad numbers reach the dashboard before they reach the data team."], ["Kiln 2.0: testing and lineage built in", "The pipeline tool most teams already use, now with trust built into it."], ["Launch plan: 10 days, 4 channels", "Seeded community, launch day, deep-dive, customer story."], ["Lead-gen: the pipeline health checker", "A free scan that gives every team a score and a fix list."], ["Results", "2,900 sign-ups and 62 sales-qualified leads in launch week."]],
  },
];

const GTM = {
  phases: [["Discover", "Weeks 1–2", "Customer interviews, win/loss review, sales call analysis, and a baseline of pipeline data."], ["Position", "Weeks 3–4", "Category, competitive alternatives, value proof and the positioning statement, tested with 8 buyers."], ["Plan", "Weeks 5–6", "ICP tiers, channel mix, pricing and packaging inputs, launch calendar, and success metrics."], ["Launch", "Weeks 7–12", "Private preview, proof assets, public launch, enablement and weekly pipeline reviews."], ["Scale", "Quarter 2+", "Double down on channels that convert; retire what doesn’t; refresh messaging from live calls."]],
  icp: [["Tier 1: Core", "Mid-market, cloud ERP, 5+ person finance team, active pain from a failed close.", "Outbound, ABM, partner referrals"], ["Tier 2: Adjacent", "Larger companies with a fragmented AP process across business units.", "Events, content, inbound"], ["Tier 3: Opportunistic", "Smaller teams who find us through search or peers.", "Self-serve, community"]],
  positioning: { statement: "For finance leaders at mid-market companies who lose days to month-end close, Lattice Ledger is the AP workflow that closes the books faster. Unlike generic automation tools, it is built around the close calendar and syncs natively with your ERP.", dots: [["Manual AP & spreadsheets", 14, 14, ""], ["Legacy AP suite", 30, 42, ""], ["Spend-management card tools", 66, 28, ""], ["Enterprise ERP module", 80, 64, ""], ["Lattice Ledger", 72, 86, "us"]], x: "Point solution → Close platform", y: "Manual → Autonomous" },
  competitors: [["", "Lattice Ledger", "Legacy AP suite", "Spend-card tool"], ["Built around month-end close", "Yes", "No", "No"], ["ERP-native two-way sync", "Yes", "Partial", "Partial"], ["Time to go live", "3 weeks", "4–6 months", "6 weeks"], ["Pricing model", "Per entity", "Per invoice", "Per card"], ["Best for", "Mid-market finance", "Large enterprise", "Spend control"]],
  messaging: [["Promise", "Close the month before the month closes you."], ["Pillar 1: Speed", "Invoices approved in hours, not days. Close in 4 days."], ["Pillar 2: Control", "Every approval auditable; every accrual current."], ["Pillar 3: Fit", "Native to NetSuite and Sage Intacct. Live in 3 weeks."], ["Proof", "11 design partners cut close from 9 days to 4."], ["Voice", "Precise, calm, numerate. Plain over clever."]],
  funnel: [["Awareness", 100, "LinkedIn ABM, CFO newsletter sponsorships, webinar", "Reach: 38,000 target-role impressions per month"], ["Consideration", 72, "Close benchmark report, ROI calculator, peer reviews", "1,900 calculator completions per quarter"], ["Evaluation", 46, "Tailored demo, ERP sandbox, CFO business case", "38% demo-to-pipeline"], ["Conversion", 24, "Mutual action plan, security pack, pilot terms", "Win rate 27% on Tier 1"], ["Expansion", 16, "Entity roll-out, QBR with close metrics, referrals", "Net revenue retention 118%"]],
  distribution: ["Owned: close benchmark report, email nurture, product-led ROI calculator", "Paid: LinkedIn ABM to named accounts, search on high-intent close terms", "Earned: CFO podcasts, controller communities, analyst briefings", "Partner: ERP consultants and fractional CFO networks"],
};

const CAMPAIGNS = [
  { type: "SaaS launch", proj: "lattice-ledger", title: "The Close Calendar launch", concept: "A 12-week launch built on one idea: finance teams live by the close calendar, so we made the campaign one.", assets: ["Launch webinar with 3 controllers", "ROI calculator", "Founder letter email", "Landing page + demo flow"] },
  { type: "LinkedIn", proj: "northwind-observe", title: "Bill shock series", concept: "Twelve posts, each opening with one number from a real, anonymized observability invoice.", assets: ["36 ad variants", "12 founder posts", "Document carousel: the cost curve", "SDR follow-up sequence"] },
  { type: "Announcement", proj: "kiln-2", title: "Kiln 2.0 in 10 days", concept: "A staged announcement from community seeding to deep-dive, each day proving a single new capability.", assets: ["Launch narrative", "Changelog page", "Release video (90 sec)", "Press kit"] },
  { type: "Lead-gen", proj: "kiln-2", title: "Pipeline health checker", concept: "A free scan of a team’s pipeline project that returns a trust score and fix list in under 3 minutes.", assets: ["Interactive checker", "Result-page email", "Retargeting ads", "Sales hand-off note"] },
  { type: "Lead-gen", proj: "lattice-ledger", title: "The 9-day close benchmark", concept: "An annual report that lets a controller compare their close time against peers, gated by one email field.", assets: ["Report and data microsite", "Peer comparison tool", "Press and podcast pitch", "Sales talk track"] },
];

const SERVICES = [["GTM strategy", "Launch plans, ICPs, positioning and distribution that connect to pipeline.", "#/gtm"], ["Product marketing", "Messaging, enablement and proof assets that sales uses on real calls.", "#/one-pagers"], ["Brand positioning", "A clear category, a point of view and a voice a team can keep using.", "#/decks"], ["Campaign development", "LinkedIn, ABM and launch programs from concept through assets.", "#/campaigns"]];
