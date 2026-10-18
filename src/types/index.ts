export type Role = "CLIENT" | "FREELANCER" | "ADMIN";

export type UserStatus = "ACTIVE" | "SUSPENDED" | "PENDING";

export type BookingStatus = "PENDING" | "ACCEPTED" | "REJECTED" | "COMPLETED" | "CANCELLED";

export type ReportTargetType = "PROFILE" | "SERVICE" | "REVIEW";

export type ReportStatus = "PENDING" | "INVESTIGATING" | "RESOLVED" | "DISMISSED";

export interface UserSession {
  id: string;
  email: string;
  name: string;
  role: Role;
  status: UserStatus;
  avatarUrl?: string | null;
  freelancerProfileId?: string | null;
  clientProfileId?: string | null;
}

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  durationMinutes: number;
  deliveryDays: number;
  isPublished: boolean;
  categoryId: string;
  categoryName?: string;
  freelancerId?: string;
  freelancerName?: string;
  freelancerTitle?: string;
  freelancerAvatar?: string;
}

export interface FreelancerCardData {
  id: string;
  userId: string;
  name: string;
  slug: string;
  title: string;
  bio: string;
  avatarUrl?: string | null;
  location?: string | null;
  experienceYears: number;
  hourlyRate: number;
  ratingAverage: number;
  ratingCount: number;
  skills: string[];
  startingPrice: number;
  servicesCount: number;
}
