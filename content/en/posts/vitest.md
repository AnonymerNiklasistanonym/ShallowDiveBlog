---
title: vitest
summary: A shallow dive into how to do tests in vitest
date: 2026-12-01
draft: true
math: true
categories:
  - Software
  - Informatics
---

## Introduction

An essential way of ensuring that your code does what it is supposed to do (and will continue to do that even if someone will make changes to the code) is to add tests.

A popular framework for testing in frontends but also all kinds of TypeScript or JavaScript code was at the time [*Jest*](https://jestjs.io/).
Since around that time *Jest* was based on [*Babel*](https://babeljs.io/) (a JavaScript compiler) but many people were switching to [*Vite*](https://vite.dev/) which is based on [*esbuild*](https://esbuild.github.io/)/[*Rollup*](https://rollupjs.org/) (JavaScript bundlers) there was a hole for a testing framework that did not depend on *Babel* but instead on the newer faster bundlers (also supporting features like Vites Hot Module Replacement (HMR) for tests).

## Setup

### Basic Setup (TypeScript)

To use `vitest` all you need to do is:

1. Add the dev dependency:

   ```sh
   npm install -D typescript vitest
   ```

2. Add the scripts to the `package.json`:

   ```jsonc
   {
     // ...
     "scripts": {
       // ...
       // Auto reload/watch which reruns tests if changes are made
       "test": "vitest",
       // [Optional] Run all tests once and then exit
       // (automatically enabled if the environment variable CI is set)
       "test:ci": "vitest run"
     }
   }
   ```

## Basics

### `describe`, `it`, `expect`

If you for example have something implemented in the module located in `example.ts`:

{{< include_code file="vitest/basics/example.ts" lang="ts" >}}

You usually create an `example.test.ts` (or `.spec.ts`) module with tests for it:

{{< include_code file="vitest/basics/describe_it_expect.test.ts" lang="ts" >}}

- A test suite `describe(name, fn)` (can be nested)
- A test case `it(name, fn)`
- A test assertion `expect(value, optionalMessage)`

Resulting in:

```
 ✓ example.test.ts (2 tests) 2ms
   ✓ add (2)                               # Test suite
     ✓ should add two positive numbers 1ms # Test case
     ✓ should add two negative numbers 0ms # Test case

 Test Files  1 passed (1)
      Tests  2 passed (2)
```

### Filtering of tests

Having test suite and test case names means you can filter your tests to only run the ones you are currently interested in:

```sh
# Filter nothing (run all test cases)
npx vitest
# Filter for all tests/test suites containing "add"
npx vitest -t add
# Filter for all tests/test suites containing "positive"
npx vitest -t "positive"
```

```
 ✓ example.test.ts (2 tests | 1 skipped) 2ms
   ✓ add (2)
     ✓ should add two positive numbers 1ms
     ↓ should add two negative numbers

 Test Files  1 passed (1)
      Tests  1 passed | 1 skipped (2)
```

### `beforeAll`, `beforeEach`, `afterEach`, `afterAll`

{{< include_code file="vitest/basics/beforeAll_beforeEach_afterEach_afterAll.test.ts" lang="ts" >}}

## Mocking

```ts
// > Otherwise e.g. await import('./info.js') would reuse the previous value
vi.resetModules();
// Clear the mock registraction so the real import can be used in tests not mocking it
vi.doUnmock('../../package.json');
// Register a mock for a custom package.json with mocked values
vi.doMock('../../package.json', () => ({
  default: { name },
}));

//#region Automatic mocking
// Traverse and replace all exports of the module
// > all methods (like writeFile) will be replaced with mock functions which return undefined
// > with .mockResolvedValue() / .mockRejectedValue() asynchronous behavior can be simulated
// If a factory function is given
vi.mock('fs/promises');
vi.mock('./git.js');
//#endregion

//#region Factory function mocking
// Provide a function that returns an object which will completely replace the module
vi.mock('fs', () => ({
  constants: { F_OK: 0 },
}));
//#endregion

//#region Type-safe mock references
// Create type-safe references to functions that have already been mocked
const mockedAccess = vi.mocked(access);
const mockedReadFile = vi.mocked(readFile);
const mockedGetHooksDir = vi.mocked(getHooksDir);
//#endregion

// Reset call history of all mocks
vi.clearAllMocks();
// Specify what value the mocked function should return when being called
mockedGetHooksDir.mockResolvedValue(hooksDir);


//#region Error Handling
describe('error handling', () => {
  it('should propagate errors from getHooksDir', async () => {
    const errorMessage = 'No hooks dir';
    mockedGetHooksDir.mockRejectedValue(new Error(errorMessage));
    await expect(getHookInstallOptions('pre-push')).rejects.toThrow(errorMessage);
  });
});
//#endregion
```

## Assertions

```ts
import { expect } from 'vitest';

expect(2 + 2).toBe(4);

expect(items).toHaveLength(3);
expect(items).toEqual(['apple', 'tomato', 'banana']);

await expect(asyncFunc()).rejects.toThrow('Error Message');
await expect(asyncFunc()).resolves.toEqual({ test: 'test' });

expect(mockedFunc).toHaveBeenCalled();
expect(mockedFunc).toHaveBeenCalledTimes(5);
expect(mockedFunc).toHaveBeenCalledWith(expect.stringContaining('something'), 'param');
expect(mockedFunc).toHaveBeenLastCalledWith('param');

expect(obj).toMatchObject(obj); // excluding extra properties or undefined
expect(obj).toStrictEqual(obj);
expect(obj).toHaveProperty('prop', 'optionalValue');

expect(something).toContain(item)
expect(something).toMatch(regexp)
expect(something).toBeTruthy()
expect(something).toBeFalsy()
expect(something).toBeNull()
expect(something).toBeUndefined()

expect.objectContaining(obj)
expect.stringMatching(regexp)

.not // negate any matcher
expect.soft(...) // collect errors without failing?
```

## Advanced

## Other

## TODO

- [ ] UI tests
