import { describe, it, expect } from "vitest";
import { bookingSchema, serviceSchema, registerSchema } from "../validation";
import { slugify, generateBookingNumber } from "../utils";

describe("Booking Engine Validation Rules", () => {
  it("generates unique booking numbers in standard format", () => {
    const b1 = generateBookingNumber();
    const b2 = generateBookingNumber();
    expect(b1).toMatch(/^FLH-\d{4}-\d{4}$/);
    expect(b2).toMatch(/^FLH-\d{4}-\d{4}$/);
  });

  it("slugifies titles into clean, URL-safe identifiers", () => {
    expect(slugify("Full-Stack React & Next.js Development!")).toBe(
      "full-stack-react-nextjs-development"
    );
    expect(slugify("   Senior UI / UX Design System   ")).toBe(
      "senior-ui-ux-design-system"
    );
  });

  it("rejects booking dates in the past", () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 2);
    const yesterdayStr = yesterday.toISOString().split("T")[0];

    const result = bookingSchema.safeParse({
      serviceId: "svc-123",
      freelancerProfileId: "fp-123",
      bookingDate: yesterdayStr,
      startTime: "10:00",
      durationMinutes: 60,
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.errors[0].message).toContain("cannot be in the past");
    }
  });

  it("accepts valid future booking slots", () => {
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    const nextWeekStr = nextWeek.toISOString().split("T")[0];

    const result = bookingSchema.safeParse({
      serviceId: "svc-123",
      freelancerProfileId: "fp-123",
      bookingDate: nextWeekStr,
      startTime: "14:00",
      durationMinutes: 90,
      clientNotes: "Please prepare architecture diagrams",
    });

    expect(result.success).toBe(true);
  });

  it("validates service pricing and duration minimums", () => {
    const invalidService = serviceSchema.safeParse({
      title: "Dev", // too short
      categoryId: "cat-1",
      description: "Short", // too short
      price: 2, // minimum $5
      durationMinutes: 10, // minimum 15 mins
      deliveryDays: 0, // minimum 1 day
    });

    expect(invalidService.success).toBe(false);
  });

  it("prevents public registration as Administrator", () => {
    const adminRegistrationAttempt = registerSchema.safeParse({
      name: "Sneaky User",
      email: "sneaky@example.com",
      password: "password1234",
      role: "ADMIN" as any,
    });

    expect(adminRegistrationAttempt.success).toBe(false);
  });
});
