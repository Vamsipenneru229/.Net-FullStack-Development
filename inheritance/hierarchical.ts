// Hierarchical inheritance: BankAccount -> SavingsAccount and CurrentAccount
class BankAccount {
  constructor(public accountNumber: string, protected balance: number) {}
  deposit(amount: number): void {
    if (amount <= 0) {
      console.log("Deposit amount must be positive.");
      return;
    }
    this.balance += amount;
    console.log(`Deposited: ₹${amount}. Balance: ₹${this.balance}`);
  }
  withdraw(amount: number): void {
    if (amount <= 0 || amount > this.balance) {
      console.log("Invalid withdrawal amount.");
      return;
    }
    this.balance -= amount;
    console.log(`Withdrawn: ₹${amount}. Balance: ₹${this.balance}`);
  }
  getBalance(): number { return this.balance; }
}

class SavingsAccount extends BankAccount {
  constructor(accountNumber: string, balance: number, public interestRate: number) {
    super(accountNumber, balance);
  }
  calculateInterest(): number {
    const interest = this.balance * this.interestRate / 100;
    console.log(`Savings interest: ₹${interest}`);
    return interest;
  }
}

class CurrentAccount extends BankAccount {
  constructor(accountNumber: string, balance: number, public overdraftLimit: number) {
    super(accountNumber, balance);
  }
  useOverdraft(amount: number): void {
    if (amount <= 0 || amount > this.balance + this.overdraftLimit) {
      console.log("Overdraft limit exceeded.");
      return;
    }
    this.balance -= amount;
    console.log(`Current account transaction: ₹${amount}. Balance: ₹${this.balance}`);
  }
}

const savings = new SavingsAccount("SB1001", 20000, 4);
savings.deposit(2000);
savings.calculateInterest();

const current = new CurrentAccount("CA2001", 10000, 5000);
current.useOverdraft(12000);

export {};
