import { loadSkills } from "@/lib/skills";
import { MCP_CATALOG } from "@/lib/mcp";
import { connection } from "next/server";

export async function GET() {
  await connection();
  const skills = loadSkills().map((s) => ({ ...s, body: undefined }));
  return Response.json({ skills, mcp: MCP_CATALOG });
}
