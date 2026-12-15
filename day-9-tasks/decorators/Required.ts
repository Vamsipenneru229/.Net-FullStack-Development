/**
 * Property decorator for required string fields.
 * A prototype accessor validates assignments made by class field initializers
 * and later updates. A WeakMap stores values separately for each instance.
 */
const values = new WeakMap<object, Map<string | symbol, unknown>>();

export function Required(target: object, propertyKey: string | symbol): void {
  const storageKey = propertyKey;

  Object.defineProperty(target, propertyKey, {
    configurable: true,
    enumerable: true,
    get(this: object): unknown {
      return values.get(this)?.get(storageKey);
    },
    set(this: object, value: unknown): void {
      const valid = typeof value === "string" && value.trim().length > 0;
      if (!valid) {
        console.error(`[Required] Validation failed: ${String(storageKey)} is required.`);
        return;
      }
      let instanceValues = values.get(this);
      if (!instanceValues) {
        instanceValues = new Map<string | symbol, unknown>();
        values.set(this, instanceValues);
      }
      instanceValues.set(storageKey, value);
      console.log(`[Required] Validation passed: ${String(storageKey)}.`);
    }
  });
}

export default Required;
