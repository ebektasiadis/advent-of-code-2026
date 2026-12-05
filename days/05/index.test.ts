import { expect, test } from 'bun:test';
import path from 'path';
import chalk from 'chalk';
import {
  appendNumber,
  part01,
  part02,
  removeLastNumber,
  replaceDigitsInNumber,
} from './index';

const testCases = [
  { part: part01, input: 'example1', expectedResult: 4268 },
  { part: part01, input: 'input', expectedResult: 24948 },
  { part: part02, input: 'example1', expectedResult: 35332647 },
  { part: part02, input: 'input', expectedResult: 37933554 },
].map((c) => ({
  ...c,
  displayedResult: c.expectedResult ? c.expectedResult : 'TBD',
}));

test.each(testCases)(
  `${chalk.cyan.bold('$part.name')} with ${chalk.magenta.bold('$input')} should be ${chalk.green.bold('$displayedResult')}`,
  async ({ part, input, expectedResult }) => {
    const textPath = path.join(import.meta.dir, `inputs/${input}.txt`);
    const fileRef = Bun.file(textPath);
    const fileExists = await fileRef.exists();

    if (!fileExists) {
      throw new Error(`Missing input file: inputs/${input}.txt`);
    }

    const fileContentText = await fileRef.text();
    const result = part(fileContentText);

    if (expectedResult === undefined) {
      console.log(`${part.name} (${input}):`, result);
      return;
    }

    expect(part(fileContentText)).toEqual(expectedResult);
  }
);

const appendNumberTestCases = [
  { currentNumber: 0, newNumber: 0, expectedResult: 0 },
  { currentNumber: 1, newNumber: 0, expectedResult: 10 },
  { currentNumber: 0, newNumber: 5, expectedResult: 5 },
  { currentNumber: 0, newNumber: 55, expectedResult: 55 },
  { currentNumber: 99, newNumber: 88, expectedResult: 9988 },
];

test.each(appendNumberTestCases)(
  'appending $newNumber to $currentNumber should be $expectedResult',
  ({ currentNumber, newNumber, expectedResult }) => {
    expect(appendNumber(currentNumber, newNumber)).toEqual(expectedResult);
  }
);

const replaceDigitsInNumberTestCases = [
  { currentNumber: 101, oldNumber: 1, newNumber: 8, expectedResult: 808 },
  { currentNumber: 101, oldNumber: 2, newNumber: 8, expectedResult: 101 },
  { currentNumber: 1111, oldNumber: 11, newNumber: 5, expectedResult: 55 },
  { currentNumber: 0, oldNumber: 0, newNumber: 10, expectedResult: 10 },
  { currentNumber: 0, oldNumber: 10, newNumber: 5, expectedResult: 0 },
];

test.each(replaceDigitsInNumberTestCases)(
  'replacing $oldNumber with $newNumber on $currentNumber should be $expectedResult',
  ({ currentNumber, oldNumber, newNumber, expectedResult }) => {
    expect(replaceDigitsInNumber(currentNumber, oldNumber, newNumber)).toEqual(
      expectedResult
    );
  }
);

const removeLastNumberTestCases = [
  { currentNumber: 0, expectedResult: 0 },
  { currentNumber: 9, expectedResult: 0 },
  { currentNumber: 10, expectedResult: 1 },
  { currentNumber: 554, expectedResult: 55 },
];

test.each(removeLastNumberTestCases)(
  'removing last digit from $currentNumber should be $expectedResult',
  ({ currentNumber, expectedResult }) => {
    expect(removeLastNumber(currentNumber)).toEqual(expectedResult);
  }
);
