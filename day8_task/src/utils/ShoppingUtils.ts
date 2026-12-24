export namespace ShoppingUtils {
  export function calculateDiscount(amount: number, discountPercent: number): number {
    if (amount < 0 || discountPercent < 0 || discountPercent > 100) {
      throw new Error("Invalid amount or discount percentage.");
    }
    return amount * discountPercent / 100;
  }

  export function calculateTotal(price: number, quantity: number, discountPercent: number = 0): number {
    if (price < 0 || quantity <= 0 || !Number.isInteger(quantity)) {
      throw new Error("Invalid price or quantity.");
    }
    const subtotal = price * quantity;
    return subtotal - calculateDiscount(subtotal, discountPercent);
  }

  export function generateOrderId(): string {
    return `ORD-${Date.now()}-${Math.floor(Math.random() * 1000).toString().padStart(3, "0")}`;
  }
}
