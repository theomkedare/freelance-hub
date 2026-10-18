import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Freelance Hub - Connect. Book. Create.",
  description:
    "The modern freelance discovery and booking marketplace connecting clients with vetted developers, designers, educators, photographers, and fitness coaches.",
  keywords: [
    "freelancers",
    "hire developers",
    "freelance marketplace",
    "book designers",
    "expert tutoring",
    "freelance platform",
  ],
  authors: [{ name: "Freelance Hub Team" }],
  openGraph: {
    title: "Freelance Hub - Connect. Book. Create.",
    description:
      "Vetted freelancers, seamless slot booking, and verified reviews.",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getCurrentUser();
  let unreadNotificationsCount = 0;

  if (user) {
    try {
      unreadNotificationsCount = await prisma.notification.count({
        where: { userId: user.id, isRead: false },
      });
    } catch (e) {
      // ignore if DB not ready
    }
  }

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col justify-between antialiased">
        <Navbar user={user} unreadNotificationsCount={unreadNotificationsCount} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
