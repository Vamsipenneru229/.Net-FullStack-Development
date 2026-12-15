/** Legacy TypeScript method decorator: logs method calls and their names. */
export function LogMethod(
  target: object,
  propertyKey: string | symbol,
  descriptor: PropertyDescriptor
): PropertyDescriptor {
  const originalMethod = descriptor.value as (...args: unknown[]) => unknown;

  descriptor.value = function (...args: unknown[]): unknown {
    console.log(`[LogMethod] Executing method: ${String(propertyKey)}`);
    return originalMethod.apply(this, args);
  };

  return descriptor;
}

export default LogMethod;
