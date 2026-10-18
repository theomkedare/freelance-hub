import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const role = formData.get("role") as string;

  let sessionData = {
    id: "usr-client-demo-101",
    email: "alex.client@example.com",
    name: "Alex Morgan",
    role: "CLIENT",
    status: "ACTIVE",
    clientProfileId: "cp-demo-1",
  };

  if (role === "FREELANCER") {
    sessionData = {
      id: "usr-freelancer-demo-102",
      email: "elena.dev@example.com",
      name: "Elena Rostova",
      role: "FREELANCER",
      status: "ACTIVE",
      clientProfileId: null,
      freelancerProfileId: "fp-demo-elena",
    } as any;
  } else if (role === "ADMIN") {
    sessionData = {
      id: "usr-admin-demo-103",
      email: "admin@freelancehub.local",
      name: "Platform Administrator",
      role: "ADMIN",
      status: "ACTIVE",
      clientProfileId: null,
      freelancerProfileId: null,
    } as any;
  }

  const response = NextResponse.redirect(
    new URL(
      role === "ADMIN"
        ? "/admin"
        : role === "FREELANCER"
        ? "/freelancer/dashboard"
        : "/client/dashboard",
      req.url
    )
  );

  response.cookies.set("flh_demo_session", JSON.stringify(sessionData), {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  return response;
}
