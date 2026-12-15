import Employee, { type EmploymentStatus } from "./Employee";
import { LogMethod } from "../decorators/LogMethod";

export interface TeamSummary {
  managerName: string;
  teamSize: number;
  members: string[];
}

export class Manager extends Employee {
  private team: Employee[] = [];

  constructor(
    id: string,
    name: string,
    email: string,
    salary: number,
    departmentCode: "HR" | "IT" | "FIN" | "SALES",
    public readonly level: number
  ) {
    super(id, name, email, salary, departmentCode);
  }

  @LogMethod
  addTeamMember(employee: Employee): void {
    if (employee.id !== this.id && !this.team.some(member => member.id === employee.id)) {
      this.team.push(employee);
    }
  }

  /** Demonstrates overriding a base-class method. */
  override getDetails(): string {
    return `[Manager L${this.level}] ${super.getDetails()}`;
  }

  getTeamSummary(): TeamSummary {
    return {
      managerName: this.name,
      teamSize: this.team.length,
      members: this.team.map(member => member.name)
    };
  }

  setTeamStatus(status: EmploymentStatus): void {
    this.team.forEach(member => { member.status = status; });
  }
}

export default Manager;
