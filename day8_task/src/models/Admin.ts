import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";

export class Admin extends User implements ProductOperations {
  private products: Product[] = [];

  public displayRole(): void {
    console.log(`${this.name} is an Administrator.`);
    console.log(`Account status: ${this.accountStatus}`);
  }

  public addProduct(product: Product): void {
    if (this.products.some(p => p.getProductId() === product.getProductId())) {
      console.log(`Product ID ${product.getProductId()} already exists.`);
      return;
    }
    this.products.push(product);
    console.log(`Added: ${product.getProductName()}`);
  }

  public updateProduct(productId: number, newName: string, newPrice: number): void {
    const product = this.products.find(p => p.getProductId() === productId);
    if (!product) {
      console.log(`Product ID ${productId} was not found.`);
      return;
    }
    product.setProductName(newName);
    product.setPrice(newPrice);
    console.log(`Updated product ID ${productId}.`);
  }

  public deleteProduct(productId: number): void {
    const index = this.products.findIndex(p => p.getProductId() === productId);
    if (index === -1) {
      console.log(`Product ID ${productId} was not found.`);
      return;
    }
    const [removed] = this.products.splice(index, 1);
    console.log(`Deleted: ${removed.getProductName()}`);
  }

  public getProducts(): Product[] {
    return [...this.products];
  }
}
