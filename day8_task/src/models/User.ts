export abstract class User {
  // public: accessible from anywhere
  public userId: number;
  public name: string;
  public email: string;

  // protected: accessible inside this class and its subclasses
  protected accountStatus: string = "Active";

  constructor(userId: number, name: string, email: string) {
    this.userId = userId;
    this.name = name;
    this.email = email;
  }

  // Abstract method: every child class must provide its own implementation.
  abstract displayRole(): void;

  // Concrete method shared by all users.
  public login(): void {
    console.log(`${this.name} (${this.email}) logged in. Account: ${this.accountStatus}`);
  }
}
