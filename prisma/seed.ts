import { PrismaClient } from "@prisma/client";
import { INITIAL_CATEGORIES, INITIAL_SKILLS, INITIAL_FREELANCERS } from "../src/lib/mock-data";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting Freelance Hub database seed...");

  // 1. Seed Categories
  console.log("Inserting categories...");
  for (const cat of INITIAL_CATEGORIES) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: {
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        icon: cat.icon,
      },
    });
  }

  // 2. Seed Skills
  console.log("Inserting skills...");
  for (const skill of INITIAL_SKILLS) {
    await prisma.skill.upsert({
      where: { slug: skill.slug },
      update: {},
      create: {
        name: skill.name,
        slug: skill.slug,
      },
    });
  }

  // 3. Seed Platform Administrator
  console.log("Creating default administrator account...");
  const adminId = "usr-admin-seed-001";
  await prisma.user.upsert({
    where: { email: "admin@freelancehub.local" },
    update: {},
    create: {
      id: adminId,
      email: "admin@freelancehub.local",
      name: "Platform Administrator",
      role: "ADMIN",
      status: "ACTIVE",
    },
  });

  // 4. Seed Demo Client
  console.log("Creating default client account...");
  const clientId = "usr-client-seed-101";
  const clientUser = await prisma.user.upsert({
    where: { email: "alex.client@example.com" },
    update: {},
    create: {
      id: clientId,
      email: "alex.client@example.com",
      name: "Alex Morgan",
      role: "CLIENT",
      status: "ACTIVE",
      avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    },
  });

  await prisma.clientProfile.upsert({
    where: { userId: clientUser.id },
    update: {},
    create: {
      userId: clientUser.id,
      company: "Morgan Digital Labs",
      bio: "Tech entrepreneur booking specialized design and engineering contractors.",
      location: "Seattle, WA",
    },
  });

  // 5. Seed Demo Freelancers with Services and Portfolios
  console.log("Creating freelancers, services, and availability schedules...");
  for (let i = 0; i < INITIAL_FREELANCERS.length; i++) {
    const f = INITIAL_FREELANCERS[i];
    const userId = `usr-fl-seed-${i + 1}`;

    const user = await prisma.user.upsert({
      where: { email: f.email },
      update: {},
      create: {
        id: userId,
        email: f.email,
        name: f.name,
        role: "FREELANCER",
        status: "ACTIVE",
        avatarUrl: f.avatarUrl,
      },
    });

    const profile = await prisma.freelancerProfile.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id,
        slug: f.slug,
        title: f.title,
        bio: f.bio,
        experienceYears: f.experienceYears,
        hourlyRate: f.hourlyRate,
        location: f.location,
        isPublished: true,
        ratingAverage: f.ratingAverage,
        ratingCount: f.ratingCount,
      },
    });

    // Link skills
    for (const skillName of f.skills) {
      const skill = await prisma.skill.findUnique({ where: { name: skillName } });
      if (skill) {
        await prisma.freelancerSkill.upsert({
          where: {
            freelancerProfileId_skillId: {
              freelancerProfileId: profile.id,
              skillId: skill.id,
            },
          },
          update: {},
          create: {
            freelancerProfileId: profile.id,
            skillId: skill.id,
          },
        });
      }
    }

    // Link Services
    const category = await prisma.category.findUnique({ where: { slug: f.categorySlug } });
    if (category) {
      for (const svc of f.services) {
        await prisma.service.upsert({
          where: { slug: svc.slug },
          update: {},
          create: {
            freelancerProfileId: profile.id,
            categoryId: category.id,
            title: svc.title,
            slug: svc.slug,
            description: svc.description,
            price: svc.price,
            durationMinutes: svc.durationMinutes,
            deliveryDays: svc.deliveryDays,
            isPublished: true,
          },
        });
      }
    }

    // Link Portfolios
    for (const p of f.portfolios) {
      await prisma.portfolioItem.create({
        data: {
          freelancerProfileId: profile.id,
          title: p.title,
          description: p.description,
          imageUrl: p.imageUrl,
          projectUrl: (p as any).projectUrl || null,
        },
      });
    }

    // Weekly Availability (Monday through Friday 9am - 5pm)
    for (let day = 1; day <= 5; day++) {
      await prisma.availabilityRule.upsert({
        where: {
          freelancerProfileId_dayOfWeek: {
            freelancerProfileId: profile.id,
            dayOfWeek: day,
          },
        },
        update: {},
        create: {
          freelancerProfileId: profile.id,
          dayOfWeek: day,
          startTime: "09:00",
          endTime: "17:00",
          isAvailable: true,
        },
      });
    }
  }

  console.log("✅ Seed finished successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
