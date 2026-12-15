"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// Named imports and a default import from separate modules.
const Employee_1 = __importDefault(require("./models/Employee"));
const Department_1 = __importDefault(require("./models/Department"));
const Manager_1 = __importDefault(require("./models/Manager"));
const EmployeeService_1 = __importDefault(require("./services/EmployeeService"));
// Primitive types, array and object types, and an optional property.
const companyName = "BrightTech Solutions";
const financialYear = 2026;
const isHiring = true;
const officeLocations = ["Vijayawada", "Hyderabad"];
const hrDepartmentInfo = { code: "HR", name: "Human Resources", location: "Vijayawada" };
// Explicit function parameter and return types.
function printHeading(title) {
    console.log(`\n========== ${title} ==========`);
}
function formatSalary(amount) {
    return `₹${amount.toLocaleString("en-IN")}`;
}
printHeading(companyName);
console.log(`Financial year: ${financialYear}; Hiring: ${isHiring}; Offices: ${officeLocations.join(", ")}`);
const service = new EmployeeService_1.default();
const hr = new Department_1.default(hrDepartmentInfo);
const it = new Department_1.default({ code: "IT", name: "Information Technology" });
console.log(service.addDepartment(hr).message);
console.log(service.addDepartment(it).message);
const employee1 = new Employee_1.default("E101", "Ananya Rao", "ananya@brighttech.com", 42000, "HR", { email: "ananya@brighttech.com", phone: "9876543210" });
const employee2 = new Employee_1.default("E102", "Rahul Kumar", "rahul@brighttech.com", 50000, "IT");
const manager = new Manager_1.default("M201", "Priya Sharma", "priya@brighttech.com", 85000, "IT", 2);
console.log(service.addEmployee(employee1).message);
console.log(service.addEmployee(employee2).message);
console.log(service.addEmployee(manager).message);
manager.addTeamMember(employee2);
printHeading("Employee Details");
service.listEmployees().forEach(record => console.log(record));
printHeading("Salary Update");
console.log(service.updateSalary("E102", 56000).message);
console.log(`Formatted salary: ${formatSalary(employee2.salary)}`);
printHeading("Search and Department Summary");
const searchTerm = "IT"; // union type alias: string or department code
console.log("Search results:", service.findEmployees(searchTerm).map(employee => employee.name));
service.listDepartments().forEach(summary => console.log(summary));
printHeading("Runtime Polymorphism / Method Overriding");
const staff = [employee1, manager];
for (const person of staff)
    console.log(person.getDetails());
printHeading("Union and Optional Types");
const currentStatus = "Active";
console.log(`Employment status: ${currentStatus}`);
console.log(`Optional phone: ${employee1.contact.phone ?? "Not provided"}`);
printHeading("Property Validation Demonstration");
// The Required decorator validates assignments; invalid values are rejected.
employee1.name = "   ";
console.log(`Name remains: ${employee1.name}`);
