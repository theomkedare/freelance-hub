import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["CLIENT", "FREELANCER"]),
});

export const clientProfileSchema = z.object({
  name: z.string().min(2, "Name is required"),
  bio: z.string().max(500, "Bio cannot exceed 500 characters").optional(),
  company: z.string().max(100).optional(),
  phone: z.string().max(20).optional(),
  location: z.string().max(100).optional(),
  avatarUrl: z.string().url().optional().or(z.literal("")),
});

export const freelancerProfileSchema = z.object({
  name: z.string().min(2, "Name is required"),
  title: z.string().min(5, "Professional title must be at least 5 characters"),
  bio: z.string().min(20, "Biography must be at least 20 characters"),
  experienceYears: z.coerce.number().min(0, "Experience cannot be negative").max(60),
  hourlyRate: z.coerce.number().min(5, "Minimum rate is $5/hr").max(10000),
  location: z.string().min(2, "Location is required"),
  skills: z.array(z.string()).min(1, "Select at least one skill"),
  avatarUrl: z.string().url().optional().or(z.literal("")),
  isPublished: z.boolean().default(true),
});

export const serviceSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters").max(120),
  categoryId: z.string().min(1, "Please select a category"),
  description: z.string().min(20, "Description must be at least 20 characters").max(2000),
  price: z.coerce.number().min(5, "Minimum price is $5").max(50000),
  durationMinutes: z.coerce.number().min(15, "Minimum duration is 15 minutes").max(1440),
  deliveryDays: z.coerce.number().min(1, "Minimum delivery is 1 day").max(90),
  isPublished: z.boolean().default(true),
});

export const bookingSchema = z.object({
  serviceId: z.string().min(1, "Service is required"),
  freelancerProfileId: z.string().min(1, "Freelancer is required"),
  bookingDate: z.string().refine((date) => {
    const parsed = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return parsed >= today;
  }, "Booking date cannot be in the past"),
  startTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format (HH:MM)"),
  durationMinutes: z.coerce.number().min(15),
  clientNotes: z.string().max(1000).optional(),
});

export const reviewSchema = z.object({
  bookingId: z.string().min(1, "Booking ID is required"),
  freelancerProfileId: z.string().min(1, "Freelancer ID is required"),
  rating: z.coerce.number().min(1, "Rating must be at least 1 star").max(5, "Maximum rating is 5 stars"),
  comment: z.string().min(10, "Review comment must be at least 10 characters").max(1000),
});

export const reportSchema = z.object({
  targetType: z.enum(["PROFILE", "SERVICE", "REVIEW"]),
  targetId: z.string().min(1, "Target ID is required"),
  reason: z.string().min(10, "Please provide a detailed reason (at least 10 characters)").max(1000),
});

export const availabilityRuleSchema = z.object({
  dayOfWeek: z.number().min(0).max(6),
  startTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
  endTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
  isAvailable: z.boolean(),
});
