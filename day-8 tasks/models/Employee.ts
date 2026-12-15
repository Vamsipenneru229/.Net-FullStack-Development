import { LogClass } from "../decorators/LogClass";
import { Required } from "../decorators/Required";
import { LogMethod } from "../decorators/LogMethod";
import type { DepartmentCode } from "./Department";

export type EmploymentStatus = "Active" | "On Leave" | "Resigned";
export type EmployeeContact = { email: string; phone?: string };

export interface EmployeeRecord {
  id: string;
  name: string;
  email: string;
  salary: number;
  departmentCode: DepartmentCode;
  status: EmploymentStatus;
}

@LogClass
export class Employee {
  @Required
  public id!: string;

  @Required
  public name!: string;

  @Required
  public email!: string;

  public status: EmploymentStatus = "Active";
  public readonly contact: EmployeeContact;

  constructor(
    id: string,
    name: string,
    email: string,
    public salary: number,
    public departmentCode: DepartmentCode,
    contact?: EmployeeContact
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.contact = contact ?? { email };
  }

  @LogMethod
  updateSalary(newSalary: number): void {
    if (!Number.isFinite(newSalary) || newSalary < 0) {
      throw new Error("Salary must be a non-negative number.");
    }
    this.salary = newSalary;
    console.log(`${this.name}'s salary updated to ₹${this.salary.toLocaleString("en-IN")}.`);
  }

  @LogMethod
  getDetails(): string {
    return `${this.id} | ${this.name} | ${this.email} | ₹${this.salary} | ${this.departmentCode} | ${this.status}`;
  }

  toRecord(): EmployeeRecord {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      salary: this.salary,
      departmentCode: this.departmentCode,
      status: this.status
    };
  }
}

export default Employee;
