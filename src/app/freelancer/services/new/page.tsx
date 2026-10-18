import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { INITIAL_CATEGORIES } from "@/lib/mock-data";
import { createServiceAction } from "@/app/actions/services";

export default async function NewServicePage() {
  await requireRole(["FREELANCER", "ADMIN"]);

  let categories: any[] = [];
  try {
    categories = await prisma.category.findMany();
  } catch (e) {
    // fallback
  }

  if (categories.length === 0) {
    categories = INITIAL_CATEGORIES.map((c, i) => ({
      id: `cat-${i}`,
      name: c.name,
      slug: c.slug,
    }));
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <Link
          href="/freelancer/services"
          className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600 mb-2"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to My Services
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Create New Service Package
        </h1>
        <p className="text-sm text-slate-500">
          Define clear deliverables, transparent fixed pricing, and session duration.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <form
          action={async (formData: FormData) => {
            "use server";
            const res = await createServiceAction(formData);
            if (res?.success) {
              const { redirect } = await import("next/navigation");
              redirect("/freelancer/services");
            }
          }}
          className="space-y-6"
        >
          <Input
            id="title"
            name="title"
            label="Service Title"
            placeholder="e.g. Full-Stack SaaS MVP Development"
            required
          />

          <div className="space-y-1">
            <label className="block text-sm font-medium text-slate-700">
              Service Category
            </label>
            <select
              name="categoryId"
              required
              className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
            >
              <option value="">Select a Category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-medium text-slate-700">
              Detailed Description & Scope
            </label>
            <textarea
              name="description"
              rows={5}
              required
              placeholder="Outline exactly what deliverables the client will receive, prerequisites, and milestone breakdown..."
              className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              id="price"
              name="price"
              type="number"
              min="5"
              max="50000"
              label="Price (USD $)"
              placeholder="150"
              required
            />

            <div className="space-y-1">
              <label className="block text-sm font-medium text-slate-700">
                Duration (Mins)
              </label>
              <select
                name="durationMinutes"
                defaultValue="60"
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                <option value="30">30 Minutes</option>
                <option value="45">45 Minutes</option>
                <option value="60">60 Minutes (1 hr)</option>
                <option value="90">90 Minutes (1.5 hrs)</option>
                <option value="120">120 Minutes (2 hrs)</option>
                <option value="240">240 Minutes (Half day)</option>
              </select>
            </div>

            <Input
              id="deliveryDays"
              name="deliveryDays"
              type="number"
              min="1"
              max="90"
              defaultValue="3"
              label="Delivery Days"
              required
            />
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <Link href="/freelancer/services">
              <Button variant="outline" type="button">
                Cancel
              </Button>
            </Link>
            <Button type="submit" variant="primary">
              Publish Service
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
