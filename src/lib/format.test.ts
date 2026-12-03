import { describe, expect, it } from "vitest";
import { formatThousandsIDR, normalizeIndonesianPhone } from "./format";

describe("formatThousandsIDR", () => {
  it("converts rupiah to thousands", () => {
    expect(formatThousandsIDR("900000.00")).toBe("900");
    expect(formatThousandsIDR(1360000)).toBe("1.360");
  });
  it("is safe on bad input", () => {
    expect(formatThousandsIDR(undefined)).toBe("0");
    expect(formatThousandsIDR("abc")).toBe("0");
  });
});

describe("normalizeIndonesianPhone", () => {
  it("normalizes common prefixes to 0-led numbers", () => {
    expect(normalizeIndonesianPhone("+62 812-5548-5002")).toBe("081255485002");
    expect(normalizeIndonesianPhone("6281255485002")).toBe("081255485002");
    expect(normalizeIndonesianPhone("81255485002")).toBe("081255485002");
    expect(normalizeIndonesianPhone("081255485002")).toBe("081255485002");
  });
});
