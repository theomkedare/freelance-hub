import Link from "next/link";
import { Clock, Calendar, ArrowRight } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ServiceItem } from "@/types";
import { formatCurrency } from "@/lib/utils";

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 p-6 flex flex-col justify-between">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          {service.categoryName && (
            <Badge variant="purple" className="text-xs">
              {service.categoryName}
            </Badge>
          )}
          <span className="text-xs text-slate-500 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {service.durationMinutes} mins
          </span>
        </div>

        <Link
          href={`/services/${service.slug}`}
          className="text-base font-bold text-slate-900 hover:text-indigo-600 transition-colors line-clamp-2"
        >
          {service.title}
        </Link>

        <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
          {service.description}
        </p>

        {service.freelancerName && (
          <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
            <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 text-xs font-semibold flex items-center justify-center">
              {service.freelancerName.charAt(0)}
            </div>
            <span className="text-xs font-medium text-slate-700">
              {service.freelancerName}
            </span>
          </div>
        )}
      </div>

      <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
        <div>
          <span className="text-lg font-bold text-slate-900">
            {formatCurrency(service.price)}
          </span>
          <span className="text-xs text-slate-500 block">
            {service.deliveryDays > 1 ? `${service.deliveryDays} days delivery` : "Same day delivery"}
          </span>
        </div>

        <Link href={`/services/${service.slug}`}>
          <Button variant="outline" size="sm" className="gap-1">
            Book Now
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
