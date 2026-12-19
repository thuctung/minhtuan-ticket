import { supabaseAdmin } from "@/lib/supabase/server";
import { DB_TABLE_NAME } from "@/commons/constant";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body: any = await req.json();
  const { site, agent } = body;

  const { data, error } = await supabaseAdmin
    .from(DB_TABLE_NAME.DEFAULT_AGENT_PRICE)
    .select("price")
    .eq("agent_code", agent)
    .eq("site_code", site)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: "Failed to fetch token" }, { status: 500 });
  }

  return NextResponse.json(data, { status: 200 });
}
