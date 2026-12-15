// Multilevel inheritance: Person -> Student -> GraduateStudent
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
    console.log(`${this.name} attends ${this.course}.`);
  }
}

class GraduateStudent extends Student {
  constructor(
    name: string,
    age: number,
    rollNo: number,
    course: string,
    public researchTopic: string
  ) {
    super(name, age, rollNo, course);
  }
  submitThesis(): void {
    console.log(`${this.name} submitted thesis: ${this.researchTopic}.`);
  }
  publishPaper(): void {
    console.log(`${this.name} published a paper on ${this.researchTopic}.`);
  }
}

const graduate = new GraduateStudent("Ravi", 24, 501, "M.Tech", "Machine Learning");
graduate.displayPerson();
graduate.attendClass();
graduate.submitThesis();
graduate.publishPaper();

export {};
