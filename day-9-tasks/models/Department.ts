export type DepartmentCode = "HR" | "IT" | "FIN" | "SALES";

export interface DepartmentInfo {
  code: DepartmentCode;
  name: string;
  location?: string;
}

export class Department {
  private employees: string[] = [];

  constructor(public readonly info: DepartmentInfo) {}

  addEmployee(employeeId: string): void {
    if (!this.employees.includes(employeeId)) this.employees.push(employeeId);
  }

  listEmployees(): string[] {
    return [...this.employees];
  }

  getSummary(): string {
    return `${this.info.name} (${this.info.code}) — ${this.employees.length} employee(s)`;
  }
}

export default Department;
