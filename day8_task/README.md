# Online Shopping Management System (TypeScript)

A beginner-friendly console application demonstrating TypeScript OOP, interfaces,
encapsulation, method overloading, access modifiers, generics, namespaces, and modules.

## Requirements
- Node.js (LTS)
- npm

## Setup and run

Open a terminal in the `OnlineShopping` folder:

```bash
npm install
npm run build
npm start
```

For development without manually running the build step:

```bash
npm run dev
```

The compiled JavaScript is generated automatically in `dist/` by the TypeScript compiler.
All application source code is written in `.ts` files under `src/`.

## Where each requirement is implemented

| Requirement | File |
|---|---|
| Abstract `User`, `login()`, `displayRole()` | `src/models/User.ts` |
| Inheritance: `Customer`, `Admin` | `src/models/Customer.ts`, `src/models/Admin.ts` |
| `ProductOperations` interface | `src/interfaces/ProductOperations.ts` |
| Encapsulation and price validation | `src/models/Product.ts` |
| `placeOrder()` overloads | `src/models/Customer.ts` |
| public, private, protected | `User.ts`, `Product.ts`, `Admin.ts` |
| Generic `Storage<T>` | `src/generics/Storage.ts` |
| `ShoppingUtils` namespace | `src/utils/ShoppingUtils.ts` |
| Imports and exports | All source modules |
| Demo / application entry point | `src/main.ts` |

## Important TypeScript note

Method overloading in TypeScript uses multiple overload signatures followed by one
implementation. The implementation checks the supplied arguments at runtime.

The `dist/` JavaScript files are compiler output. Do not edit them; edit the `.ts`
files in `src/` and run `npm run build` again.
