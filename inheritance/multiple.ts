// Multiple inheritance in TypeScript is modeled with interfaces.
// SmartPhone implements Camera and MusicPlayer.
interface Camera {
  takePhoto(): void;
  recordVideo(): void;
}

interface MusicPlayer {
  playMusic(): void;
  stopMusic(): void;
}

class SmartPhone implements Camera, MusicPlayer {
  constructor(public brand: string) {}
  takePhoto(): void { console.log(`${this.brand}: Photo captured.`); }
  recordVideo(): void { console.log(`${this.brand}: Video recording started.`); }
  playMusic(): void { console.log(`${this.brand}: Music is playing.`); }
  stopMusic(): void { console.log(`${this.brand}: Music stopped.`); }
}

const phone = new SmartPhone("Pixel");
phone.takePhoto();
phone.recordVideo();
phone.playMusic();
phone.stopMusic();

// Additional interface example from the diagram: Payment implements both contracts.
interface Printable { printReceipt(): void; }
interface Refundable { processRefund(): void; }

class Payment implements Printable, Refundable {
  constructor(public amount: number, public transactionId: string) {}
  pay(): void { console.log(`Paid ₹${this.amount}; transaction ${this.transactionId}.`); }
  printReceipt(): void { console.log(`Receipt for ${this.transactionId}: ₹${this.amount}`); }
  processRefund(): void { console.log(`Refund processed for ${this.transactionId}.`); }
}

const payment = new Payment(1499, "TXN501");
payment.pay();
payment.printReceipt();
payment.processRefund();

export {};
