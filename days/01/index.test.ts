import { expect, test } from 'bun:test';
import path from 'path';
import chalk from 'chalk';
import { part01, part02 } from './index';

const testCases = [
  { part: part01, input: 'example', expectedResult: 186276 },
  { part: part01, input: 'input', expectedResult: 392977760 },
  { part: part02, input: 'example', expectedResult: 193050 },
  { part: part02, input: 'input', expectedResult: 93999312 },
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
