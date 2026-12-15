"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogClass = LogClass;
/** Legacy TypeScript class decorator: logs when the class is decorated. */
function LogClass(constructor) {
    console.log(`[LogClass] Class decorated: ${constructor.name}`);
    return constructor;
}
exports.default = LogClass;
