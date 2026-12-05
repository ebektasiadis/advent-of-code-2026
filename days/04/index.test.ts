import { expect, test } from 'bun:test';
import path from 'path';
import chalk from 'chalk';
import { part01, part02 } from './index';

const testCases = [
  { part: part01, input: 'example1', expectedResult: 3 },
  { part: part01, input: 'example2', expectedResult: 2 },
  { part: part01, input: 'example3', expectedResult: 5 },
  { part: part01, input: 'example4', expectedResult: 4 },
  { part: part01, input: 'example5', expectedResult: 1 },
  { part: part01, input: 'example6', expectedResult: 1 },
  { part: part01, input: 'example7', expectedResult: 16 },
  { part: part01, input: 'input', expectedResult: 8046 },
  { part: part02, input: 'example8', expectedResult: 16 },
  { part: part02, input: 'input', expectedResult: 1855 },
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
