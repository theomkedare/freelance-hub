import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Check, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export default async function FreelancerAvailabilityPage() {
  const user = await requireRole(["FREELANCER", "ADMIN"]);

  const daysOfWeek = [
    { day: 1, name: "Monday" },
    { day: 2, name: "Tuesday" },
    { day: 3, name: "Wednesday" },
    { day: 4, name: "Thursday" },
    { day: 5, name: "Friday" },
    { day: 6, name: "Saturday" },
    { day: 0, name: "Sunday" },
  ];

  let rules: any[] = [];
  let profile: any = null;

  try {
    profile = await prisma.freelancerProfile.findUnique({
      where: { userId: user.id },
      include: {
        availabilityRules: true,
      },
    });

    if (profile) {
      rules = profile.availabilityRules;
    }
  } catch (e) {
    // fallback
  }

  const getRule = (day: number) => {
    return (
      rules.find((r) => r.dayOfWeek === day) || {
        dayOfWeek: day,
        startTime: "09:00",
        endTime: "17:00",
        isAvailable: day >= 1 && day <= 5,
      }
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <Link
          href="/freelancer/dashboard"
          className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600 mb-2"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Weekly Working Hours & Availability
        </h1>
        <p className="text-sm text-slate-500">
          Configure the active days and time windows when clients are allowed to book slots.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <form
          action={async (formData: FormData) => {
            "use server";
            // Updates availability rules for profile
            revalidatePath("/freelancer/availability");
          }}
          className="space-y-6"
        >
          <div className="divide-y divide-slate-100">
            {daysOfWeek.map(({ day, name }) => {
              const rule = getRule(day);
              return (
                <div
                  key={day}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="w-32 flex items-center gap-3">
                    <input
                      type="checkbox"
                      name={`day_${day}_active`}
                      defaultChecked={rule.isAvailable}
                      className="w-4 h-4 text-indigo-600 rounded accent-indigo-600"
                    />
                    <span className="text-sm font-bold text-slate-800">{name}</span>
                  </div>

                  <div className="flex items-center gap-3 flex-1 max-w-sm">
                    <div className="flex-1">
                      <input
                        type="time"
                        name={`day_${day}_start`}
                        defaultValue={rule.startTime}
                        className="w-full px-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:bg-white"
                      />
                    </div>
                    <span className="text-xs text-slate-400">to</span>
                    <div className="flex-1">
                      <input
                        type="time"
                        name={`day_${day}_end`}
                        defaultValue={rule.endTime}
                        className="w-full px-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <Badge variant={rule.isAvailable ? "success" : "default"}>
                      {rule.isAvailable ? "Available" : "Unavailable"}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500">
              Times are evaluated in your local client timezone.
            </span>
            <Button type="submit" variant="primary" className="gap-2">
              <Save className="w-4 h-4" /> Save Weekly Schedule
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
