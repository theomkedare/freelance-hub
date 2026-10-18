import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    await supabase.auth.signOut();
  } catch (e) {
    // ignore
  }

  const response = NextResponse.redirect(new URL("/login", req.url));
  response.cookies.delete("flh_demo_session");
  return response;
}
