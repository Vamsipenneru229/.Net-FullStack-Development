"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Manager = void 0;
const Employee_1 = __importDefault(require("./Employee"));
const LogMethod_1 = require("../decorators/LogMethod");
class Manager extends Employee_1.default {
    constructor(id, name, email, salary, departmentCode, level) {
        super(id, name, email, salary, departmentCode);
        this.level = level;
        this.team = [];
    }
    addTeamMember(employee) {
        if (employee.id !== this.id && !this.team.some(member => member.id === employee.id)) {
            this.team.push(employee);
        }
    }
    /** Demonstrates overriding a base-class method. */
    getDetails() {
        return `[Manager L${this.level}] ${super.getDetails()}`;
    }
    getTeamSummary() {
        return {
            managerName: this.name,
            teamSize: this.team.length,
            members: this.team.map(member => member.name)
        };
    }
    setTeamStatus(status) {
        this.team.forEach(member => { member.status = status; });
    }
}
exports.Manager = Manager;
__decorate([
    LogMethod_1.LogMethod
], Manager.prototype, "addTeamMember", null);
exports.default = Manager;
