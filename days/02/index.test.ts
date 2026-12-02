import { expect, test } from 'bun:test';
import path from 'path';
import chalk from 'chalk';
import { getDistance, part01, part02 } from './index';

const testCases = [
  { part: part01, input: 'example1', expectedResult: 16 },
  { part: part01, input: 'example2', expectedResult: 11 },
  { part: part01, input: 'example3', expectedResult: 30 },
  { part: part01, input: 'example4', expectedResult: 35 },
  { part: part01, input: 'input', expectedResult: 3368 },
  { part: part02, input: 'example5', expectedResult: 32 },
  { part: part02, input: 'example6', expectedResult: 33 },
  { part: part02, input: 'example7', expectedResult: 55 },
  { part: part02, input: 'example8', expectedResult: 103 },
  { part: part02, input: 'input', expectedResult: 5629 },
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

const getDistanceTestCases = [
  { colorKey1: 'r', colorKey2: 'r', expectedResult: 6 },
  { colorKey1: 'r', colorKey2: 'g', expectedResult: 3 },
  { colorKey1: 'g', colorKey2: 'r', expectedResult: 3 },
  { colorKey1: 'r', colorKey2: 'v', expectedResult: 5 },
];

test.each(getDistanceTestCases)(
  'distance between $colorKey1 to $colorKey2 should be $expectedResult',
  ({ colorKey1, colorKey2, expectedResult }) => {
    expect(getDistance(colorKey1, colorKey2)).toEqual(expectedResult);
  }
);
