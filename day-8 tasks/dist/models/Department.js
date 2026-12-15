"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Department = void 0;
class Department {
    constructor(info) {
        this.info = info;
        this.employees = [];
    }
    addEmployee(employeeId) {
        if (!this.employees.includes(employeeId))
            this.employees.push(employeeId);
    }
    listEmployees() {
        return [...this.employees];
    }
    getSummary() {
        return `${this.info.name} (${this.info.code}) — ${this.employees.length} employee(s)`;
    }
}
exports.Department = Department;
exports.default = Department;
