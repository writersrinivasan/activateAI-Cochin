/* ------------------------------------------------------------------
   Life of an Agent: all content in one place.
   Written for a mixed room: every item has a plain line, an everyday
   picture, the technical name, and a "say this" script for the presenter.
------------------------------------------------------------------- */

export type Station = {
  id: string;
  n: number;
  zone: "start" | "think" | "fetch" | "check" | "finish";
  title: string;          // plain name
  oneLine: string;        // ≤ 15 words
  picture: string;        // everyday analogy
  tech: string;           // what engineers call it
  where: string;          // where the request physically is
  say: string;            // presenter script (audience terms)
  card: [string, string]; // field added to the job card
  icon: string;           // lucide icon name
};

export const STORY = {
  who: "Owner of a small manufacturing unit, Kalamassery",
  channel: "WhatsApp",
  time: "Monday, 9:02 AM",
  message: "Who owes us money this month? Send polite reminders to anyone late.",
};

export const ZONES: Record<Station["zone"], { label: string; color: string; tint: string }> = {
  start: { label: "It starts", color: "#3b3fd8", tint: "#e8e9ff" },
  think: { label: "It thinks", color: "#d6287f", tint: "#fce4f0" },
  fetch: { label: "It gathers", color: "#0e9f8e", tint: "#e3f6f3" },
  check: { label: "It checks", color: "#d4a017", tint: "#fbf1d4" },
  finish: { label: "It finishes", color: "#2e9e4f", tint: "#e6f5ea" },
};

export const STATIONS: Station[] = [
  {
    id: "trigger", n: 1, zone: "start", icon: "BellRing",
    title: "The knock on the door",
    oneLine: "Something wakes the agent up: a message, a clock, or an event.",
    picture: "Like the shop bell ringing. Nothing happens until someone (or something) rings it.",
    tech: "Trigger / event: chat message, webhook, schedule (cron), email",
    where: "On the owner's phone → travels over the internet to the company's agent server",
    say: "An agent doesn't sit and think all day. It sleeps until something knocks. That knock can be a person typing on WhatsApp, an alarm clock (every Monday 9 AM), or an event, like an invoice turning 45 days old. Today, our owner types one line on WhatsApp.",
    card: ["Request", "“Who owes us money? Send reminders.”"],
  },
  {
    id: "gate", n: 2, zone: "start", icon: "ShieldCheck",
    title: "Security at the gate",
    oneLine: "Who is asking? Are they allowed? Is the request safe?",
    picture: "The security guard at the factory gate checks your ID before you walk in.",
    tech: "Authentication, authorisation (roles), input guardrails, prompt-injection filter",
    where: "The front door of the agent server",
    say: "Before any work starts, the agent checks identity. Is this really the owner's number? Is this person allowed to see money matters? A junior staff member asking the same question might get a polite ‘not permitted’. This is where most security lives.",
    card: ["Asked by", "Owner ✓ allowed: finance data"],
  },
  {
    id: "understand", n: 3, zone: "think", icon: "Ear",
    title: "Listening carefully",
    oneLine: "The AI brain reads the message and works out what is really wanted.",
    picture: "A good manager repeats your request back: “So you want the list AND the reminders, right?”",
    tech: "LLM intent understanding: goal, entities, constraints",
    where: "Inside the AI model (the ‘brain’), called by the agent",
    say: "Now the brain, the large language model, reads the sentence like a human would. It understands two jobs here: find who is late, and send polite reminders. It also notices the word ‘polite’. Tone matters.",
    card: ["Goal", "1) List overdue customers 2) Send polite reminders"],
  },
  {
    id: "plan", n: 4, zone: "think", icon: "ListChecks",
    title: "Making the to-do list",
    oneLine: "Big goal is broken into small, ordered steps.",
    picture: "Before a wedding sadya, the cook writes the list: buy, cut, cook, serve. In that order.",
    tech: "Planning / task decomposition (ReAct: think → act → observe)",
    where: "Still in the brain; the plan is written onto the job card",
    say: "The agent writes itself a to-do list: get the unpaid invoices, sort them by how late they are, check our rules, draft messages, get approval, send. A plan makes the work predictable, and you can read it later.",
    card: ["Plan", "Fetch dues → sort → check rules → draft → approve → send"],
  },
  {
    id: "skill", n: 5, zone: "think", icon: "BookOpen",
    title: "Opening the right manual",
    oneLine: "It scans its shelf of Skills and opens only the one that fits.",
    picture: "A library shelf: you read the spines (titles), then open just one book.",
    tech: "Skill discovery: reads every SKILL.md description, loads one body (progressive disclosure)",
    where: "The Skills library (folders on the agent server)",
    say: "Here is today's big idea. The agent is a generalist. Your company's know-how lives in Skills: small instruction manuals. The agent reads only the labels on the shelf, picks ‘managing-msme-cashflow’, and opens that one manual. It doesn't read the whole library, so it stays fast and cheap.",
    card: ["Skill used", "managing-msme-cashflow-and-gst"],
  },
  {
    id: "memory", n: 6, zone: "fetch", icon: "NotebookPen",
    title: "Checking past notes",
    oneLine: "It remembers what happened before: preferences, past conversations.",
    picture: "The old accountant who remembers: “That hotel always pays after the 10th, don't worry.”",
    tech: "Memory: short-term (this conversation), long-term (stored notes), state & checkpoints",
    where: "The memory store / database",
    say: "Good employees remember. The agent checks its notes: last month the owner asked to skip reminders to one long-standing customer. That preference is honoured automatically.",
    card: ["Remembered", "Skip reminders to ‘Distributor, Thrissur’ (owner's wish)"],
  },
  {
    id: "rag", n: 7, zone: "fetch", icon: "FileSearch",
    title: "Checking the rule book",
    oneLine: "It looks up your documents for the exact rule, not from memory.",
    picture: "The munshi opens the ledger page before answering a buyer.",
    tech: "RAG: Retrieval-Augmented Generation (search your documents, quote the relevant part)",
    where: "Company documents: policy PDFs, SOPs, contracts (in a searchable store)",
    say: "Instead of guessing, the agent searches your own documents and finds the collection policy and the MSME 45-day payment rule. It quotes the exact passage. That's how we cut down made-up answers.",
    card: ["Rules found", "Collection policy; MSME 45-day rule"],
  },
  {
    id: "mcp", n: 8, zone: "fetch", icon: "Plug",
    title: "Calling other departments",
    oneLine: "It fetches live data from your systems through standard connectors.",
    picture: "Picking up the intercom: “Accounts, please send today's outstanding list.”",
    tech: "MCP: Model Context Protocol tool calls to Tally/ERP, bank, CRM",
    where: "Travels out to Tally / ERP / bank and back, through MCP connectors",
    say: "Now the agent needs real numbers. Through a standard connector called MCP, it asks the accounting system for unpaid invoices. Think of MCP as a universal plug: build it once for Tally, and every AI tool you buy later can use it.",
    card: ["Live data", "5 unpaid invoices · ₹58.6 lakh · 3 over 45 days"],
  },
  {
    id: "team", n: 9, zone: "fetch", icon: "Users",
    title: "Asking a colleague",
    oneLine: "For specialised work, it hands a task to another agent and waits.",
    picture: "The manager asks the Malayalam writer in the team to draft the letters.",
    tech: "Multi-agent handoff / sub-agent / A2A (Agent-to-Agent) protocol",
    where: "Passed to a ‘Communication agent’, which may run on another server or from another vendor",
    say: "Sometimes one agent asks another. Here it hands a task card to a Communication agent: ‘Draft polite reminders in English and Malayalam for these three customers.’ It waits, and gets the drafts back. Same as delegating inside a team.",
    card: ["Delegated", "Drafts → Communication agent (EN + ML)"],
  },
  {
    id: "check", n: 10, zone: "check", icon: "SearchCheck",
    title: "Proof-reading",
    oneLine: "It checks its own work against rules before anyone sees it.",
    picture: "Re-counting the cash before handing it over.",
    tech: "Validation scripts, self-reflection loop, output guardrails",
    where: "Back on the agent server; a check script runs",
    say: "Before showing anything, the agent re-checks: do the totals match? Is any message rude? Did we include a customer the owner said to skip? If something fails, it fixes and checks again, automatically.",
    card: ["Checks", "Totals ✓ tone ✓ skip-list ✓ (1 fix made)"],
  },
  {
    id: "human", n: 11, zone: "check", icon: "UserCheck",
    title: "The boss signs",
    oneLine: "It pauses and waits for a human to approve anything risky.",
    picture: "Maker-checker in a bank: one prepares, another signs.",
    tech: "Human-in-the-loop (HITL): workflow pauses at a checkpoint; resume on approval",
    where: "A notification on the owner's phone; the work is frozen and saved until a reply",
    say: "Nothing goes out to customers without a human yes. The agent sends the owner a preview: three reminders, with the total. The work is paused and saved; it can wait minutes or days. The owner taps Approve.",
    card: ["Approved by", "Owner · 9:07 AM"],
  },
  {
    id: "act", n: 12, zone: "finish", icon: "Send",
    title: "Doing the job",
    oneLine: "It acts in the real world and reports back.",
    picture: "The courier finally delivers the letters, and you get a delivery receipt.",
    tech: "Action tools (send message, create record) + final response",
    where: "Out to WhatsApp Business / email for customers; summary back to the owner",
    say: "Only now does the agent act: three polite reminders go out, and the owner gets a one-screen summary: who owes what, what was sent, what to watch. Five minutes, start to finish.",
    card: ["Done", "3 reminders sent · summary to owner"],
  },
  {
    id: "learn", n: 13, zone: "finish", icon: "LineChart",
    title: "Writing the diary",
    oneLine: "Every step is logged, measured, and used to improve next time.",
    picture: "The end-of-day register and the monthly performance review.",
    tech: "Observability (traces, cost, latency), evaluations, feedback → improve the Skill",
    where: "Logs & dashboards; feedback goes to the Skill's owner",
    say: "Everything is written down: who asked, what was read, which systems were touched, who approved, and the cost. If the owner says ‘next time, also cc my accountant’, that becomes one new line in the Skill. The agent gets better without anyone rewriting software.",
    card: ["Logged", "12 steps · 2 systems · ₹1.40 AI cost · feedback saved"],
  },
];

export type Channel = {
  id: string;
  from: string;
  to: string;
  name: string;
  picture: string;
  tech: string;
  plain: string;
  techMsg: string;
  color: string;
};

export const CHANNELS: Channel[] = [
  {
    id: "h2a", from: "Person", to: "Agent", color: "#3b3fd8",
    name: "Everyday language",
    picture: "Talking to your manager",
    tech: "Natural language over chat, WhatsApp, email, voice",
    plain: "“Who owes us money this month? Send polite reminders.”",
    techMsg: `{ "user": "owner@unit", "channel": "whatsapp",\n  "text": "Who owes us money this month?..." }`,
  },
  {
    id: "a2m", from: "Agent", to: "AI brain", color: "#d6287f",
    name: "Thinking on paper",
    picture: "Writing your thoughts on a notepad, then reading them back",
    tech: "Prompt → response with the LLM (system rules + Skill + data)",
    plain: "“Here are our rules and today's data. What should the plan be?”",
    techMsg: `messages: [\n  { role: "system", content: "<Skill: managing-msme-cashflow>" },\n  { role: "user", content: "Who owes us money..." } ]`,
  },
  {
    id: "a2t", from: "Agent", to: "Systems", color: "#d4a017",
    name: "A filled-in form",
    picture: "A request slip sent to the accounts department",
    tech: "MCP: Model Context Protocol (JSON-RPC tools/call)",
    plain: "“Accounts: please send all unpaid invoices.”",
    techMsg: `{ "jsonrpc": "2.0", "method": "tools/call",\n  "params": { "name": "get_receivables" } }`,
  },
  {
    id: "a2a", from: "Agent", to: "Agent", color: "#0e9f8e",
    name: "A handover note",
    picture: "A task card handed to a colleague, with a status: started, done",
    tech: "A2A: Agent-to-Agent protocol (agent card, task, status, result)",
    plain: "“Please draft 3 polite reminders in English and Malayalam. Send back by 9:05.”",
    techMsg: `{ "task": "draft_reminders", "to": "comms-agent",\n  "input": [3 customers], "status": "submitted" }`,
  },
  {
    id: "a2mem", from: "Agent", to: "Memory", color: "#7b3fe4",
    name: "The job card & diary",
    picture: "The file folder that travels with a job, plus the office diary",
    tech: "State + checkpoints (LangGraph), long-term memory store",
    plain: "“Step 8 done. Data saved. Next: proof-read.”",
    techMsg: `checkpoint { thread: "t-42", step: 8,\n  state: { skill, data, draft } }`,
  },
  {
    id: "a2h", from: "Agent", to: "Approver", color: "#e0452b",
    name: "A ‘sign here’ slip",
    picture: "The cheque that waits on the boss's desk",
    tech: "Human-in-the-loop interrupt → resume with decision",
    plain: "“3 reminders ready, total ₹49.3 lakh overdue. Approve?”",
    techMsg: `interrupt({ draft, approver: "Owner" })\n→ resume({ action: "approve" })`,
  },
];

export const TEAM = {
  lead: { name: "Coordinator agent", role: "Owns the goal, splits work, assembles the answer", icon: "Crown" },
  members: [
    { name: "Finance agent", role: "Reads ledger, sorts overdue invoices", skill: "managing-msme-cashflow", icon: "Wallet", color: "#d4a017" },
    { name: "Compliance agent", role: "Checks MSME rules & our policy", skill: "msme-rules (RAG)", icon: "Scale", color: "#3b3fd8" },
    { name: "Communication agent", role: "Writes reminders in English + Malayalam", skill: "writing-customer-reminders", icon: "MessagesSquare", color: "#0e9f8e" },
  ],
  steps: [
    { from: "lead", to: 0, msg: "Get me everyone overdue > 30 days" },
    { from: 0, to: "lead", msg: "5 invoices, 3 over 45 days" },
    { from: "lead", to: 1, msg: "Any rule we must mention?" },
    { from: 1, to: "lead", msg: "MSME 45-day rule applies to all 3 (large buyers)" },
    { from: "lead", to: 2, msg: "Draft 3 polite reminders, EN + ML" },
    { from: 2, to: "lead", msg: "3 drafts ready ✓" },
    { from: "lead", to: "human", msg: "Ready for your approval" },
  ] as { from: number | "lead"; to: number | "lead" | "human"; msg: string }[],
};

export const CAREER = [
  { n: 1, title: "Spot the job", hr: "Write the job description", agent: "Pick one repeated task with a clear owner and a measurable result", who: "Business head", icon: "Search" },
  { n: 2, title: "Write the manual", hr: "Prepare the training manual", agent: "Capture the expert's steps, rules & gotchas as a Skill (SKILL.md)", who: "Domain expert", icon: "FilePen" },
  { n: 3, title: "Give access", hr: "Issue ID card & system logins", agent: "Connect only the systems it needs via MCP, with read-only access first", who: "IT / CTO", icon: "KeyRound" },
  { n: 4, title: "Test it", hr: "Probation assessment", agent: "Run 10–20 real past cases; compare with what your best person did", who: "Analyst", icon: "FlaskConical" },
  { n: 5, title: "Supervised work", hr: "Work under a senior", agent: "Shadow mode: it drafts, humans approve everything", who: "Process owner", icon: "Eye" },
  { n: 6, title: "Go live", hr: "Confirmation", agent: "Let low-risk steps run on their own; keep approval for money & customers", who: "CXO sign-off", icon: "Rocket" },
  { n: 7, title: "Performance review", hr: "Monthly review", agent: "Watch accuracy, time saved, cost, complaints on a dashboard", who: "Ops / CFO", icon: "Gauge" },
  { n: 8, title: "Grow or retire", hr: "Promote, retrain or exit", agent: "Improve the Skill, give it new tasks, or switch it off cleanly", who: "Business head", icon: "RefreshCw" },
];

export const SAFETY = [
  { risk: "It makes something up", net: "Rule book lookup (RAG) + proof-reading step", icon: "FileWarning" },
  { risk: "It does the wrong thing", net: "Human approval before money, customers or patients", icon: "Hand" },
  { risk: "It sees what it shouldn't", net: "Gate check + least-privilege access (read-only first)", icon: "Lock" },
  { risk: "Someone tricks it", net: "Input guardrails; never obey instructions hidden in documents", icon: "Bug" },
  { risk: "Costs run away", net: "Budgets, limits and the diary (monitoring)", icon: "IndianRupee" },
  { risk: "Nobody owns it", net: "A named owner per Skill, reviewed like a policy", icon: "BadgeCheck" },
];

/* 30-minute run sheet: the whole session, using both pages */
export const RUN_SHEET = [
  { start: 0, mins: 2, title: "Hello & who I am", where: "/#speaker", note: "Metrics, the Chennai → Jaipur → Cochin tour. One sentence: ‘Most AI projects fail on execution, not technology.’", color: "#3b3fd8" },
  { start: 2, mins: 3, title: "What is an agent? Why Skills?", where: "/lifecycle#what", note: "Assistant answers; agent gets things done. Agents are generic; your know-how (Skills) is the moat.", color: "#d6287f" },
  { start: 5, mins: 9, title: "Life of one request (13 stops)", where: "/lifecycle#journey", note: "Play the journey. ~40 seconds per stop. Point at the job card filling up.", color: "#0e9f8e" },
  { start: 14, mins: 5, title: "Live demo", where: "/#studio", note: "Run the seafood or MSME scenario. Show the approval pause. Then the ‘wedding speech’ (no Skill).", color: "#e0452b" },
  { start: 19, mins: 3, title: "How agents talk", where: "/lifecycle#talk", note: "6 channels. Toggle plain ↔ technical once for the CTOs.", color: "#d4a017" },
  { start: 22, mins: 2, title: "Agents as a team", where: "/lifecycle#team", note: "Coordinator + specialists. Rule: start with one agent + Skills.", color: "#7b3fe4" },
  { start: 24, mins: 3, title: "An agent's career in your company", where: "/lifecycle#career", note: "Hire → train → probation → confirm → review. Safety nets.", color: "#2e9e4f" },
  { start: 27, mins: 3, title: "Your Monday action + Q&A", where: "/#playbook", note: "One task, one owner, one Skill, 30 days.", color: "#0f1b2d" },
];
