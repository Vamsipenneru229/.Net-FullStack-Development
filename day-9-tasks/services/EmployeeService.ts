import Employee, { type EmployeeRecord } from "../models/Employee";
import Department, { type DepartmentInfo } from "../models/Department";
import { LogMethod } from "../decorators/LogMethod";

export type EmployeeSearch = string | DepartmentInfo["code"];

export interface ServiceResult<T> {
  success: boolean;
  message: string;
  data?: T;
}

export class EmployeeService {
  private readonly employees: Employee[] = [];
  private readonly departments: Department[] = [];

  @LogMethod
  addDepartment(department: Department): ServiceResult<Department> {
    if (this.departments.some(item => item.info.code === department.info.code)) {
      return { success: false, message: `Department ${department.info.code} already exists.` };
    }
    this.departments.push(department);
    return { success: true, message: `Department ${department.info.name} added.`, data: department };
  }

  @LogMethod
  addEmployee(employee: Employee): ServiceResult<Employee> {
    if (this.employees.some(item => item.id === employee.id)) {
      return { success: false, message: `Employee ID ${employee.id} already exists.` };
    }
    if (!this.departments.some(item => item.info.code === employee.departmentCode)) {
      return { success: false, message: `Department ${employee.departmentCode} does not exist.` };
    }
    this.employees.push(employee);
    this.departments.find(item => item.info.code === employee.departmentCode)?.addEmployee(employee.id);
    return { success: true, message: `Employee ${employee.name} added successfully.`, data: employee };
  }

  @LogMethod
  updateSalary(employeeId: string, salary: number): ServiceResult<Employee> {
    const employee = this.employees.find(item => item.id === employeeId);
    if (!employee) return { success: false, message: `Employee ${employeeId} not found.` };
    try {
      employee.updateSalary(salary);
      return { success: true, message: "Salary updated successfully.", data: employee };
    } catch (error) {
      return { success: false, message: error instanceof Error ? error.message : "Unknown error." };
    }
  }

  findEmployees(search: EmployeeSearch): Employee[] {
    return this.employees.filter(employee =>
      employee.id === search || employee.name.toLowerCase().includes(String(search).toLowerCase()) ||
      employee.departmentCode === search
    );
  }

  listEmployees(): EmployeeRecord[] {
    return this.employees.map(employee => employee.toRecord());
  }

  listDepartments(): string[] {
    return this.departments.map(department => department.getSummary());
  }
}

export default EmployeeService;
