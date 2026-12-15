// Runtime polymorphism: a child class overrides a parent method.
class Payment {
  constructor(protected amount: number) {}
  pay(): void { console.log(`Processing payment of ₹${this.amount}.`); }
}

class UPI extends Payment {
  override pay(): void { console.log(`Paid ₹${this.amount} using UPI.`); }
}
class CreditCard extends Payment {
  constructor(amount: number, public cardNumber: string) { super(amount); }
  override pay(): void { console.log(`Paid ₹${this.amount} using credit card ending ${this.cardNumber.slice(-4)}.`); }
}
class NetBanking extends Payment {
  override pay(): void { console.log(`Paid ₹${this.amount} using Net Banking.`); }
}

console.log("--- Online Payment Application ---");
const paymentMethods: Payment[] = [
  new UPI(500),
  new CreditCard(1200, "1234567812345678"),
  new NetBanking(2500)
];
paymentMethods.forEach(method => method.pay());

// Food delivery example: Restaurant subclasses override prepareFood().
class Restaurant {
  constructor(public restaurantName: string) {}
  prepareFood(): void { console.log(`${this.restaurantName} is preparing an order.`); }
}
class PizzaRestaurant extends Restaurant {
  override prepareFood(): void { console.log(`${this.restaurantName}: Preparing fresh pizza.`); }
}
class BiryaniRestaurant extends Restaurant {
  override prepareFood(): void { console.log(`${this.restaurantName}: Preparing hot biryani.`); }
}
class BurgerRestaurant extends Restaurant {
  override prepareFood(): void { console.log(`${this.restaurantName}: Preparing a burger.`); }
}

console.log("\\n--- Food Delivery Application ---");
const restaurants: Restaurant[] = [
  new PizzaRestaurant("Pizza Hub"),
  new BiryaniRestaurant("Spice House"),
  new BurgerRestaurant("Burger Point")
];
restaurants.forEach(restaurant => restaurant.prepareFood());

export {};
