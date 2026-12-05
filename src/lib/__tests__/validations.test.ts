import { describe, expect, it } from "vitest";
import {
  contactFormSchema,
  homepageContactSchema,
  newsletterSchema,
} from "@/lib/validations";

describe("contactFormSchema", () => {
  it("accepts a valid enquiry and trims whitespace", () => {
    const result = contactFormSchema.safeParse({
      name: "  Amina Perera  ",
      email: "  amina@example.com  ",
      phone: " +94 77 123 4567 ",
      jurisdiction: "UAE",
      message: "  Interested in Dubai Marina apartments.  ",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Amina Perera");
      expect(result.data.email).toBe("amina@example.com");
      expect(result.data.phone).toBe("+94 77 123 4567");
      expect(result.data.message).toBe("Interested in Dubai Marina apartments.");
    }
  });

  it("allows optional empty phone and jurisdiction fields", () => {
    const result = contactFormSchema.safeParse({
      name: "Nimal Silva",
      email: "nimal@example.com",
      phone: "",
      jurisdiction: "",
      message: "Looking for advisory consultation.",
    });

    expect(result.success).toBe(true);
  });

  it("rejects empty or whitespace-only name and message", () => {
    const result = contactFormSchema.safeParse({
      name: "   ",
      email: "valid@example.com",
      message: "   ",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = result.error.issues.map((issue) => issue.path[0]);
      expect(fields).toContain("name");
      expect(fields).toContain("message");
    }
  });

  it("rejects invalid email addresses", () => {
    const result = contactFormSchema.safeParse({
      name: "Investor",
      email: "not-an-email",
      message: "Hello",
    });

    expect(result.success).toBe(false);
  });

  it("enforces max-length limits on name, phone, and message", () => {
    const result = contactFormSchema.safeParse({
      name: "a".repeat(101),
      email: "valid@example.com",
      phone: "1".repeat(31),
      message: "m".repeat(2001),
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = result.error.issues.map((issue) => issue.path[0]);
      expect(fields).toEqual(expect.arrayContaining(["name", "phone", "message"]));
    }
  });
});

describe("newsletterSchema", () => {
  it("accepts and trims a valid email", () => {
    const result = newsletterSchema.safeParse({ email: "  investor@example.com " });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("investor@example.com");
    }
  });

  it("rejects malformed or overlong emails", () => {
    expect(newsletterSchema.safeParse({ email: "bad-email" }).success).toBe(false);
    expect(
      newsletterSchema.safeParse({ email: `${"a".repeat(250)}@example.com` }).success,
    ).toBe(false);
  });
});

describe("homepageContactSchema", () => {
  it("accepts valid split first/last name contact data", () => {
    const result = homepageContactSchema.safeParse({
      firstName: "  Tariq ",
      lastName: " Al-Mansoor ",
      email: "tariq@example.com",
      message: "Requesting portfolio brochure.",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.firstName).toBe("Tariq");
      expect(result.data.lastName).toBe("Al-Mansoor");
    }
  });

  it("rejects missing lastName or firstName exceeding 50 characters", () => {
    const result = homepageContactSchema.safeParse({
      firstName: "x".repeat(51),
      lastName: "   ",
      email: "tariq@example.com",
      message: "Hi",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = result.error.issues.map((issue) => issue.path[0]);
      expect(fields).toEqual(expect.arrayContaining(["firstName", "lastName"]));
    }
  });
});
