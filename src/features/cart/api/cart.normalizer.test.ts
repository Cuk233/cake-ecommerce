import { describe, expect, it } from "vitest";
import { normalizeCartResponse } from "./cart.normalizer";

const rawCart = {
  id: "gid://shopify/Cart/abc?key=k1",
  buyerIdentity: { customer: { email: "a@b.com", firstName: "A", lastName: "B" } },
  lines: {
    nodes: [
      {
        id: "gid://shopify/CartLine/1?cart=abc",
        quantity: 2,
        attributes: [
          { key: "Cake Wording", value: "Happy Birthday" },
          { key: "Greetings", value: "" },
        ],
        merchandise: {
          id: "gid://shopify/ProductVariant/1",
          title: "20",
          availableForSale: true,
          price: { amount: "400000.00", currencyCode: "IDR" },
          product: { title: "Red Velvet Cake" },
          image: { url: "https://cdn.shopify.com/x.jpg" },
        },
      },
    ],
  },
  cost: { subtotalAmount: { amount: 800000, currencyCode: "IDR" } },
};

describe("normalizeCartResponse", () => {
  it("handles a bare cart envelope", () => {
    const cart = normalizeCartResponse(rawCart);
    expect(cart?.id).toBe(rawCart.id);
    expect(cart?.totalQuantity).toBe(2);
    expect(cart?.subtotalFormatted).toBe("800");
    expect(cart?.lines[0].cakeWording).toBe("Happy Birthday");
    expect(cart?.lines[0].subtitle).toBe("20cm with cake wording");
  });

  it("handles the data.cart envelope", () => {
    expect(normalizeCartResponse({ cart: rawCart })?.id).toBe(rawCart.id);
  });

  it("handles the cartLinesUpdate envelope", () => {
    expect(
      normalizeCartResponse({ cartLinesUpdate: { cart: rawCart } })?.id
    ).toBe(rawCart.id);
  });

  it("returns null for empty payloads", () => {
    expect(normalizeCartResponse(null)).toBeNull();
    expect(normalizeCartResponse({ cart: null })).toBeNull();
  });
});
