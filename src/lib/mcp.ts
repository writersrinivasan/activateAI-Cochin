/**
 * Simulated MCP servers. Each one mimics what a real MCP connector returns (a tools/call result).
 * ALL DATA IS SAMPLE DATA FOR TRAINING: swap each handler for a real MCP server
 * (port community system, ERP, Tally, HIS, PMS, HRMS) without changing the Skills.
 */
export type McpCall = {
  server: string;
  tool: string;
  args: Record<string, unknown>;
  request: object;
  result: unknown;
  ms: number;
};

type Handler = (args: Record<string, unknown>, query: string) => unknown;

const pick = (q: string, map: Record<string, string>, dflt: string) => {
  const l = q.toLowerCase();
  for (const k of Object.keys(map)) if (l.includes(k)) return map[k];
  return dflt;
};

const SERVERS: Record<string, { label: string; system: string; tools: Record<string, Handler> }> = {
  "kochi-port": {
    label: "Kochi Port (sample)",
    system: "Port community system / shipping line API",
    tools: {
      get_vessel_schedule: (_a, q) => {
        const dest = pick(q, { eu: "Rotterdam", europe: "Rotterdam", us: "New York", usa: "New York", japan: "Tokyo", dubai: "Jebel Ali", gulf: "Jebel Ali" }, "Rotterdam");
        return {
          terminal: "ICTT Vallarpadam, Kochi",
          destination: dest,
          sailings: [
            { vessel: "MV Sample Periyar", doc_cutoff: "Thu 10:00", departs: "Sat", transit_days: dest === "Jebel Ali" ? 6 : 24, reefer_slots: 4 },
            { vessel: "MV Sample Vembanad", doc_cutoff: "Next Tue 10:00", departs: "Next Thu", transit_days: dest === "Jebel Ali" ? 6 : 22, reefer_slots: 11 },
          ],
          reefer_plugin_per_day_inr: 2800,
        };
      },
    },
  },
  "fx-rates": {
    label: "FX rates (sample)",
    system: "Bank treasury feed",
    tools: {
      get_rate: (_a, q) => {
        const pair = pick(q, { eu: "EUR/INR", euro: "EUR/INR", german: "EUR/INR", oman: "OMR/INR", uae: "AED/INR", dubai: "AED/INR", gulf: "AED/INR", maldiv: "USD/INR", japan: "JPY/INR" }, "USD/INR");
        const rates: Record<string, number> = { "EUR/INR": 96.4, "USD/INR": 88.7, "AED/INR": 24.15, "OMR/INR": 230.4, "JPY/INR": 0.59 };
        return { pair, indicative_rate: rates[pair], note: "Indicative sample rate: bank rate on the negotiation day applies" };
      },
    },
  },
  "kerala-weather": {
    label: "Kerala weather (sample)",
    system: "IMD / KSDMA alert feed",
    tools: {
      get_monsoon_outlook: (_a, q) => {
        const district = pick(q, { idukki: "Idukki", aluva: "Ernakulam", kochi: "Ernakulam", cochin: "Ernakulam", kumarakom: "Kottayam", varkala: "Thiruvananthapuram", munnar: "Idukki", cardamom: "Idukki" }, "Ernakulam");
        return {
          district,
          season: "Southwest monsoon (Jun–Sep)",
          outlook: "Normal to above-normal rainfall expected (sample)",
          current_alert: "Yellow",
          flowering_rain_deficit_pct: district === "Idukki" ? -14 : null,
          upstream_dam_advisory: district === "Ernakulam" ? "Idamalayar & Idukki: no shutter advisory today" : null,
        };
      },
    },
  },
  "spice-auction": {
    label: "Spice e-auction (sample)",
    system: "Auction results feed",
    tools: {
      get_recent_auctions: () => ({
        commodity: "Small cardamom",
        unit: "INR/kg",
        auctions: [
          { date: "Nov 18", centre: "Puttady", arrived_kg: 61200, avg: 2386, max: 3010 },
          { date: "Nov 21", centre: "Bodinayakanur", arrived_kg: 58800, avg: 2412, max: 3055 },
          { date: "Nov 24", centre: "Puttady", arrived_kg: 55400, avg: 2455, max: 3120 },
          { date: "Nov 26", centre: "Bodinayakanur", arrived_kg: 52100, avg: 2498, max: 3180 },
          { date: "Nov 28", centre: "Puttady", arrived_kg: 49800, avg: 2541, max: 3205 },
          { date: "Dec 1", centre: "Bodinayakanur", arrived_kg: 47300, avg: 2602, max: 3260 },
        ],
      }),
    },
  },
  "msme-ledger": {
    label: "MSME ledger (sample)",
    system: "Tally / ERP connector",
    tools: {
      get_receivables: () => ({
        currency: "INR",
        invoices: [
          { customer: "Large retail chain (sample)", amount: 1840000, days_outstanding: 52, buyer_type: "large" },
          { customer: "Hotel group (sample)", amount: 620000, days_outstanding: 38, buyer_type: "medium" },
          { customer: "Export house (sample)", amount: 2150000, days_outstanding: 71, buyer_type: "large" },
          { customer: "Distributor, Thrissur (sample)", amount: 310000, days_outstanding: 18, buyer_type: "small" },
          { customer: "Hospital (sample)", amount: 940000, days_outstanding: 95, buyer_type: "large" },
        ],
      }),
      get_payables: () => ({
        currency: "INR",
        bank_balance: 1260000,
        due_30_days: [
          { item: "Salaries", amount: 1450000, due: "Dec 31" },
          { item: "GST payment (GSTR-3B)", amount: 410000, due: "Dec 20" },
          { item: "Raw material supplier", amount: 780000, due: "Dec 15" },
          { item: "Term-loan EMI", amount: 220000, due: "Dec 5" },
        ],
      }),
    },
  },
  "resort-pms": {
    label: "Resort PMS (sample)",
    system: "Property management system",
    tools: {
      get_occupancy: () => ({
        property: "Backwater resort, 40 rooms (sample)",
        occupancy_pct: { Jul_last_year: 38, Aug_last_year: 44, peak_season_avg: 82 },
        avg_room_rate_inr: { monsoon: 7200, peak: 14500 },
        top_source_markets_monsoon: ["UAE", "Saudi Arabia", "Bengaluru", "Germany"],
      }),
    },
  },
  "talent-bench": {
    label: "Talent bench (sample)",
    system: "HRMS / resource management",
    tools: {
      get_bench_capacity: () => ({
        location: "Infopark, Kochi (sample)",
        available_now: { "React/Next.js": 6, "Java/Spring": 4, "Python/Data": 5, "QA automation": 3, "DevOps/Cloud": 2, "GenAI/LLM": 2 },
        hiring_30_days_capacity: 8,
        annual_attrition_pct: 9,
        blended_cost_inr_per_hour: 1850,
      }),
    },
  },
  "hospital-his": {
    label: "Hospital HIS (sample)",
    system: "Hospital information system",
    tools: {
      get_package_rates: (_a, q) => {
        const proc = pick(q, { knee: "Total knee replacement (single)", cardiac: "CABG", heart: "CABG", bypass: "CABG", spine: "Spine fusion (single level)" }, "Total knee replacement (single)");
        const rates: Record<string, [number, number, number]> = {
          "Total knee replacement (single)": [285000, 6, 10],
          CABG: [420000, 8, 14],
          "Spine fusion (single level)": [350000, 7, 12],
        };
        const [inr, los, city] = rates[proc];
        return { procedure: proc, package_inr: inr, hospital_stay_days: los, recommended_city_stay_days: city, excludes: ["Implant upgrade", "ICU extension", "Complications", "Attendant accommodation"] };
      },
    },
  },
};

export const MCP_CATALOG = Object.entries(SERVERS).map(([id, s]) => ({
  id,
  label: s.label,
  system: s.system,
  tools: Object.keys(s.tools),
}));

let rpcId = 1;
export async function callMcpTool(qualified: string, query: string): Promise<McpCall> {
  const [server, tool] = qualified.split(".");
  const t0 = Date.now();
  const handler = SERVERS[server]?.tools[tool];
  const args = { query };
  const request = { jsonrpc: "2.0", id: rpcId++, method: "tools/call", params: { name: tool, arguments: args } };
  await new Promise((r) => setTimeout(r, 180 + Math.random() * 220)); // network feel
  const result = handler ? handler(args, query) : { error: `Unknown tool ${qualified}` };
  return { server, tool, args, request, result, ms: Date.now() - t0 };
}
