import { describe, expect, it } from "vitest";
import { deliverySchema } from "./checkout.schema";
import { registerSchema, loginSchema } from "@/features/auth/schemas/auth.schema";
import { editCartLineSchema } from "@/features/cart/schemas/cart.schema";

describe("checkout deliverySchema", () => {
  it("accepts valid delivery details", () => {
    const result = deliverySchema.safeParse({
      deliveryDate: new Date("2026-12-25"),
      deliveryTime: "3PM - 5PM",
      phone: "081255485002",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid phone numbers and missing fields", () => {
    expect(
      deliverySchema.safeParse({
        deliveryDate: new Date("2026-12-25"),
        deliveryTime: "3PM - 5PM",
        phone: "123",
      }).success
    ).toBe(false);

    expect(
      deliverySchema.safeParse({
        deliveryDate: new Date("2026-12-25"),
        deliveryTime: "3PM - 5PM",
        phone: "081234567890123",
      }).success
    ).toBe(false);
  });
});

describe("auth schemas", () => {
  it("validates login credentials", () => {
    expect(
      loginSchema.safeParse({ email: "user@example.com", password: "secret" }).success
    ).toBe(true);
    expect(loginSchema.safeParse({ email: "bad", password: "" }).success).toBe(false);
  });

  it("enforces password complexity on register", () => {
    expect(
      registerSchema.safeParse({
        email: "user@example.com",
        password: "Password1",
        first_name: "Jane",
        last_name: "Doe",
      }).success
    ).toBe(true);

    expect(
      registerSchema.safeParse({
        email: "user@example.com",
        password: "weak",
        first_name: "Jane",
        last_name: "Doe",
      }).success
    ).toBe(false);
  });
});

describe("editCartLineSchema", () => {
  it("enforces max character limits for wording and greeting", () => {
    expect(
      editCartLineSchema.safeParse({
        cakeWordingEnabled: true,
        cakeWording: "Happy Birthday!",
        greetingEnabled: true,
        greeting: "Best wishes!",
      }).success
    ).toBe(true);

    expect(
      editCartLineSchema.safeParse({
        cakeWordingEnabled: true,
        cakeWording: "x".repeat(51),
        greetingEnabled: false,
        greeting: "",
      }).success
    ).toBe(false);
  });
});
