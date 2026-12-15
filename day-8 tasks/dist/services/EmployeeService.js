"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeService = void 0;
const LogMethod_1 = require("../decorators/LogMethod");
class EmployeeService {
    constructor() {
        this.employees = [];
        this.departments = [];
    }
    addDepartment(department) {
        if (this.departments.some(item => item.info.code === department.info.code)) {
            return { success: false, message: `Department ${department.info.code} already exists.` };
        }
        this.departments.push(department);
        return { success: true, message: `Department ${department.info.name} added.`, data: department };
    }
    addEmployee(employee) {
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
    updateSalary(employeeId, salary) {
        const employee = this.employees.find(item => item.id === employeeId);
        if (!employee)
            return { success: false, message: `Employee ${employeeId} not found.` };
        try {
            employee.updateSalary(salary);
            return { success: true, message: "Salary updated successfully.", data: employee };
        }
        catch (error) {
            return { success: false, message: error instanceof Error ? error.message : "Unknown error." };
        }
    }
    findEmployees(search) {
        return this.employees.filter(employee => employee.id === search || employee.name.toLowerCase().includes(String(search).toLowerCase()) ||
            employee.departmentCode === search);
    }
    listEmployees() {
        return this.employees.map(employee => employee.toRecord());
    }
    listDepartments() {
        return this.departments.map(department => department.getSummary());
    }
}
exports.EmployeeService = EmployeeService;
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "addDepartment", null);
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "addEmployee", null);
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "updateSalary", null);
exports.default = EmployeeService;
