import Link from "next/link";
import Image from "next/image";
import { MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import { RatingStars } from "./rating-stars";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { FreelancerCardData } from "@/types";
import { formatCurrency } from "@/lib/utils";

interface FreelancerCardProps {
  freelancer: FreelancerCardData;
}

export function FreelancerCard({ freelancer }: FreelancerCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col justify-between group">
      <div className="p-6 space-y-4">
        {/* Header: Avatar, Name, Title, Rating */}
        <div className="flex items-start gap-4">
          <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-200">
            {freelancer.avatarUrl ? (
              <Image
                src={freelancer.avatarUrl}
                alt={freelancer.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center font-bold text-lg text-indigo-600 bg-indigo-50">
                {freelancer.name.charAt(0)}
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <Link
                href={`/freelancers/${freelancer.slug}`}
                className="text-base font-bold text-slate-900 hover:text-indigo-600 truncate transition-colors"
              >
                {freelancer.name}
              </Link>
              <span title="Verified Professional">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              </span>
            </div>
            <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
              {freelancer.title}
            </p>

            <div className="mt-2 flex items-center gap-2">
              <RatingStars
                rating={freelancer.ratingAverage}
                count={freelancer.ratingCount}
                size="sm"
              />
            </div>
          </div>
        </div>

        {/* Bio */}
        <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
          {freelancer.bio}
        </p>

        {/* Location & Experience */}
        <div className="flex items-center gap-4 text-xs text-slate-500 pt-1 border-t border-slate-100">
          {freelancer.location && (
            <div className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>{freelancer.location}</span>
            </div>
          )}
          <div>
            <span className="font-medium text-slate-700">{freelancer.experienceYears}+ years</span> exp
          </div>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {freelancer.skills.slice(0, 4).map((skill) => (
            <Badge key={skill} variant="default" className="text-[11px]">
              {skill}
            </Badge>
          ))}
          {freelancer.skills.length > 4 && (
            <span className="text-[11px] text-slate-400 self-center">
              +{freelancer.skills.length - 4} more
            </span>
          )}
        </div>
      </div>

      {/* Footer: Price & View Profile CTA */}
      <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
        <div>
          <span className="text-[11px] text-slate-500 block uppercase font-medium">Starting from</span>
          <span className="text-lg font-bold text-slate-900">
            {formatCurrency(freelancer.startingPrice || freelancer.hourlyRate)}
          </span>
          <span className="text-xs text-slate-500"> / session</span>
        </div>

        <Link href={`/freelancers/${freelancer.slug}`}>
          <Button variant="primary" size="sm" className="gap-1 group/btn">
            View Profile
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
