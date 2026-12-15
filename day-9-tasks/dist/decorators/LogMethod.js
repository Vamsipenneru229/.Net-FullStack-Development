"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogMethod = LogMethod;
/** Legacy TypeScript method decorator: logs method calls and their names. */
function LogMethod(target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        console.log(`[LogMethod] Executing method: ${String(propertyKey)}`);
        return originalMethod.apply(this, args);
    };
    return descriptor;
}
exports.default = LogMethod;
