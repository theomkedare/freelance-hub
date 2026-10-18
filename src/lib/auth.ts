import { createClient } from "./supabase/server";
import { prisma } from "./prisma";
import { UserSession, Role } from "@/types";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export async function getCurrentUser(): Promise<UserSession | null> {
  try {
    const cookieStore = await cookies();
    // Check for demo session cookie if set (for immediate zero-config testing)
    const demoSession = cookieStore.get("flh_demo_session")?.value;
    if (demoSession) {
      try {
        const parsed = JSON.parse(demoSession);
        if (parsed && parsed.id) return parsed as UserSession;
      } catch (e) {
        // ignore parse error
      }
    }

    const supabase = await createClient();
    const {
      data: { user: sbUser },
      error,
    } = await supabase.auth.getUser();

    if (error || !sbUser) {
      return null;
    }

    // Lookup user in Prisma database
    let dbUser = await prisma.user.findUnique({
      where: { id: sbUser.id },
      include: {
        freelancerProfile: { select: { id: true } },
        clientProfile: { select: { id: true } },
      },
    });

    // If user exists in Supabase Auth but not yet in Prisma, sync them
    if (!dbUser) {
      const role = (sbUser.user_metadata?.role as Role) || "CLIENT";
      const name = sbUser.user_metadata?.name || sbUser.email?.split("@")[0] || "User";

      dbUser = await prisma.user.create({
        data: {
          id: sbUser.id,
          email: sbUser.email || `${sbUser.id}@freelancehub.local`,
          name,
          role,
          status: "ACTIVE",
          avatarUrl: sbUser.user_metadata?.avatar_url || null,
        },
        include: {
          freelancerProfile: { select: { id: true } },
          clientProfile: { select: { id: true } },
        },
      });

      // Auto-create client profile if role is CLIENT
      if (role === "CLIENT") {
        await prisma.clientProfile.create({
          data: { userId: dbUser.id },
        });
      }
    }

    if (dbUser.status === "SUSPENDED") {
      return null;
    }

    return {
      id: dbUser.id,
      email: dbUser.email,
      name: dbUser.name,
      role: dbUser.role as Role,
      status: dbUser.status as any,
      avatarUrl: dbUser.avatarUrl,
      freelancerProfileId: dbUser.freelancerProfile?.id,
      clientProfileId: dbUser.clientProfile?.id,
    };
  } catch (err) {
    console.error("Error in getCurrentUser:", err);
    return null;
  }
}

export async function requireAuth(): Promise<UserSession> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  return user;
}

export async function requireRole(allowedRoles: Role[]): Promise<UserSession> {
  const user = await requireAuth();
  if (!allowedRoles.includes(user.role)) {
    if (user.role === "ADMIN") redirect("/admin");
    if (user.role === "FREELANCER") redirect("/freelancer/dashboard");
    redirect("/client/dashboard");
  }
  return user;
}
