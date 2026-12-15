"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Employee = void 0;
const LogClass_1 = require("../decorators/LogClass");
const Required_1 = require("../decorators/Required");
const LogMethod_1 = require("../decorators/LogMethod");
let Employee = class Employee {
    constructor(id, name, email, salary, departmentCode, contact) {
        this.salary = salary;
        this.departmentCode = departmentCode;
        this.status = "Active";
        this.id = id;
        this.name = name;
        this.email = email;
        this.contact = contact ?? { email };
    }
    updateSalary(newSalary) {
        if (!Number.isFinite(newSalary) || newSalary < 0) {
            throw new Error("Salary must be a non-negative number.");
        }
        this.salary = newSalary;
        console.log(`${this.name}'s salary updated to ₹${this.salary.toLocaleString("en-IN")}.`);
    }
    getDetails() {
        return `${this.id} | ${this.name} | ${this.email} | ₹${this.salary} | ${this.departmentCode} | ${this.status}`;
    }
    toRecord() {
        return {
            id: this.id,
            name: this.name,
            email: this.email,
            salary: this.salary,
            departmentCode: this.departmentCode,
            status: this.status
        };
    }
};
exports.Employee = Employee;
__decorate([
    Required_1.Required
], Employee.prototype, "id", void 0);
__decorate([
    Required_1.Required
], Employee.prototype, "name", void 0);
__decorate([
    Required_1.Required
], Employee.prototype, "email", void 0);
__decorate([
    LogMethod_1.LogMethod
], Employee.prototype, "updateSalary", null);
__decorate([
    LogMethod_1.LogMethod
], Employee.prototype, "getDetails", null);
exports.Employee = Employee = __decorate([
    LogClass_1.LogClass
], Employee);
exports.default = Employee;
