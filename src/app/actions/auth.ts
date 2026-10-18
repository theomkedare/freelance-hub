"use server";

import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { registerSchema, loginSchema } from "@/lib/validation";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Role } from "@/types";
import { slugify } from "@/lib/utils";

export async function loginAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const result = loginSchema.safeParse({ email, password });
  if (!result.success) {
    return { error: result.error.errors[0].message };
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return { error: error.message };
    }

    if (!data.user) {
      return { error: "Login failed" };
    }

    revalidatePath("/", "layout");
  } catch (err: any) {
    return { error: err.message || "An unexpected error occurred" };
  }

  redirect("/client/dashboard");
}

export async function registerAction(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const role = (formData.get("role") as Role) || "CLIENT";

  const result = registerSchema.safeParse({ name, email, password, role });
  if (!result.success) {
    return { error: result.error.errors[0].message };
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          role,
        },
      },
    });

    if (error) {
      return { error: error.message };
    }

    if (data.user) {
      // Sync with Prisma database
      const user = await prisma.user.create({
        data: {
          id: data.user.id,
          email,
          name,
          role,
          status: "ACTIVE",
        },
      });

      if (role === "CLIENT") {
        await prisma.clientProfile.create({
          data: { userId: user.id },
        });
      } else if (role === "FREELANCER") {
        await prisma.freelancerProfile.create({
          data: {
            userId: user.id,
            slug: `${slugify(name)}-${Math.floor(1000 + Math.random() * 9000)}`,
            title: "Professional Freelancer",
            bio: "Welcome to my Freelance Hub profile. Updates coming soon.",
            experienceYears: 1,
            hourlyRate: 50,
            isPublished: false,
          },
        });
      }
    }

    revalidatePath("/", "layout");
  } catch (err: any) {
    return { error: err.message || "Registration failed" };
  }

  redirect(role === "FREELANCER" ? "/freelancer/profile" : "/client/dashboard");
}
