import { Admin } from "./models/Admin";
import { Customer } from "./models/Customer";
import { Product } from "./models/Product";
import { Order } from "./models/Order";
import { Storage } from "./generics/Storage";
import { ShoppingUtils } from "./utils/ShoppingUtils";

console.log("========== ONLINE SHOPPING MANAGEMENT SYSTEM ==========");

// Create users.
const admin = new Admin(1, "Ravi", "ravi@shop.com");
const customer = new Customer(2, "Sita", "sita@gmail.com");

console.log("\n1. USER ROLES AND LOGIN");
admin.displayRole();
admin.login();
customer.displayRole();
customer.login();

// Admin product operations.
console.log("\n2. ADMIN PRODUCT OPERATIONS");
const laptop = new Product(101, "Laptop", 55000);
const phone = new Product(102, "Smartphone", 25000);
const headphones = new Product(103, "Headphones", 2000);

admin.addProduct(laptop);
admin.addProduct(phone);
admin.addProduct(headphones);
admin.updateProduct(103, "Wireless Headphones", 2500);
admin.deleteProduct(102);

// Generic storage for three different data types.
console.log("\n3. GENERIC STORAGE");
const productStorage = new Storage<Product>();
admin.getProducts().forEach(product => productStorage.addItem(product));

const customerStorage = new Storage<Customer>();
customerStorage.addItem(customer);

const orderStorage = new Storage<Order>();

console.log("Stored products:");
productStorage.getAllItems().forEach(product => product.displayProduct());
console.log(`Stored customers: ${customerStorage.getAllItems().map(c => c.name).join(", ")}`);

// Method overloading demonstrations.
console.log("\n4. CUSTOMER PLACE ORDER (METHOD OVERLOADING)");
customer.placeOrder("Laptop");
customer.placeOrder("Wireless Headphones", 2);
customer.placeOrder("Wireless Headphones", 2, "SAVE10");

// Namespace utility methods and order storage.
console.log("\n5. SHOPPING UTILITIES AND ORDER");
const selectedProduct = productStorage.getItem(0);
const quantity = 1;
const discountPercent = 10;
const discount = ShoppingUtils.calculateDiscount(selectedProduct.getPrice() * quantity, discountPercent);
const total = ShoppingUtils.calculateTotal(selectedProduct.getPrice(), quantity, discountPercent);
const order: Order = {
  orderId: ShoppingUtils.generateOrderId(),
  customerId: customer.userId,
  productName: selectedProduct.getProductName(),
  quantity,
  total
};
orderStorage.addItem(order);

console.log(`Subtotal: ₹${(selectedProduct.getPrice() * quantity).toFixed(2)}`);
console.log(`Discount (${discountPercent}%): ₹${discount.toFixed(2)}`);
console.log(`Final total: ₹${total.toFixed(2)}`);
console.log("Generated order:", orderStorage.getItem(0));

// Encapsulation validation demonstration.
console.log("\n6. ENCAPSULATION VALIDATION");
try {
  laptop.setPrice(-500);
} catch (error) {
  console.log(`Validation worked: ${(error as Error).message}`);
}

console.log("\n========== APPLICATION COMPLETED ==========");
