"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Required = Required;
/**
 * Property decorator for required string fields.
 * A prototype accessor validates assignments made by class field initializers
 * and later updates. A WeakMap stores values separately for each instance.
 */
const values = new WeakMap();
function Required(target, propertyKey) {
    const storageKey = propertyKey;
    Object.defineProperty(target, propertyKey, {
        configurable: true,
        enumerable: true,
        get() {
            return values.get(this)?.get(storageKey);
        },
        set(value) {
            const valid = typeof value === "string" && value.trim().length > 0;
            if (!valid) {
                console.error(`[Required] Validation failed: ${String(storageKey)} is required.`);
                return;
            }
            let instanceValues = values.get(this);
            if (!instanceValues) {
                instanceValues = new Map();
                values.set(this, instanceValues);
            }
            instanceValues.set(storageKey, value);
            console.log(`[Required] Validation passed: ${String(storageKey)}.`);
        }
    });
}
exports.default = Required;
