/** Legacy TypeScript class decorator: logs when the class is decorated. */
export function LogClass<T extends Function>(constructor: T): T {
  console.log(`[LogClass] Class decorated: ${constructor.name}`);
  return constructor;
}

export default LogClass;
