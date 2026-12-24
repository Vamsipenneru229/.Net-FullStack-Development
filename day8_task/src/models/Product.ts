export class Product {
  // private: can only be accessed directly inside Product.
  private productId: number;
  private productName: string;
  private price: number = 0;

  constructor(productId: number, productName: string, price: number) {
    this.productId = productId;
    this.productName = productName;
    this.setPrice(price);
  }

  public getProductId(): number {
    return this.productId;
  }

  public getProductName(): string {
    return this.productName;
  }

  public setProductName(name: string): void {
    if (name.trim().length === 0) {
      throw new Error("Product name cannot be empty.");
    }
    this.productName = name;
  }

  public getPrice(): number {
    return this.price;
  }

  public setPrice(price: number): void {
    if (!Number.isFinite(price) || price < 0) {
      throw new Error("Product price must be a valid non-negative number.");
    }
    this.price = price;
  }

  public displayProduct(): void {
    console.log(`ID: ${this.productId} | Product: ${this.productName} | Price: ₹${this.price.toFixed(2)}`);
  }
}
