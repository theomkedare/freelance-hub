"use server";

import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function toggleFavoriteAction(freelancerProfileId: string) {
  const user = await requireAuth();

  const existing = await prisma.favorite.findUnique({
    where: {
      clientId_freelancerProfileId: {
        clientId: user.id,
        freelancerProfileId,
      },
    },
  });

  if (existing) {
    await prisma.favorite.delete({
      where: { id: existing.id },
    });
    revalidatePath("/client/favorites");
    return { favorited: false };
  } else {
    await prisma.favorite.create({
      data: {
        clientId: user.id,
        freelancerProfileId,
      },
    });
    revalidatePath("/client/favorites");
    return { favorited: true };
  }
}
