// Hybrid inheritance: Person is the base; Student and Teacher derive from it.
// ResearchStudent combines class inheritance with the Researcher interface.
class Person {
  constructor(public name: string, public age: number) {}
  displayDetails(): void { console.log(`${this.name}, age ${this.age}`); }
}

class Student extends Person {
  constructor(name: string, age: number, public rollNo: number) { super(name, age); }
  attendClass(): void { console.log(`${this.name} is attending class.`); }
}

class Teacher extends Person {
  constructor(name: string, age: number, public subject: string) { super(name, age); }
  teach(): void { console.log(`${this.name} teaches ${this.subject}.`); }
}

interface Researcher {
  researchTopic: string;
  submitResearch(): void;
}

class ResearchStudent extends Student implements Researcher {
  constructor(name: string, age: number, rollNo: number, public researchTopic: string) {
    super(name, age, rollNo);
  }
  submitResearch(): void { console.log(`${this.name} submitted research on ${this.researchTopic}.`); }
}

const learner = new ResearchStudent("Meera", 23, 701, "Artificial Intelligence");
learner.displayDetails();
learner.attendClass();
learner.submitResearch();

const teacher = new Teacher("Kiran", 38, "Computer Science");
teacher.displayDetails();
teacher.teach();

export {};
