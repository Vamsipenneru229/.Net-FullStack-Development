import { User } from "./User";

export class Customer extends User {
  // Method overload signatures (compile-time).
  public placeOrder(productName: string): void;
  public placeOrder(productName: string, quantity: number): void;
  public placeOrder(productName: string, quantity: number, couponCode: string): void;

  // One implementation handles all overload formats.
  public placeOrder(productName: string, quantity: number = 1, couponCode?: string): void {
    if (quantity <= 0 || !Number.isInteger(quantity)) {
      throw new Error("Quantity must be a positive whole number.");
    }

    console.log("\n--- Order Details ---");
    console.log(`Customer: ${this.name}`);
    console.log(`Product: ${productName}`);
    console.log(`Quantity: ${quantity}`);
    if (couponCode) {
      console.log(`Coupon: ${couponCode}`);
    } else {
      console.log("Coupon: Not applied");
    }
    console.log("Order placed successfully.");
  }

  public displayRole(): void {
    console.log(`${this.name} is a Customer.`);
    // accountStatus is protected, so a subclass can access it.
    console.log(`Account status: ${this.accountStatus}`);
  }

  public viewProducts(): void {
    console.log("Customer can view the available products.");
  }
}
