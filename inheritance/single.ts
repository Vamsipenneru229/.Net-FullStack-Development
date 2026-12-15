// Single inheritance: Person -> Student
class Person {
  constructor(public name: string, public age: number) {}
  displayPerson(): void {
    console.log(`Name: ${this.name}, Age: ${this.age}`);
  }
}

class Student extends Person {
  constructor(name: string, age: number, public rollNo: number, public course: string) {
    super(name, age);
  }
  attendClass(): void {
    console.log(`${this.name} is attending ${this.course}.`);
  }
}

const student = new Student("Anu", 20, 101, "TypeScript");
student.displayPerson();
student.attendClass();

export {};
