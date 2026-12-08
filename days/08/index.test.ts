import { expect, test } from 'bun:test';
import path from 'path';
import chalk from 'chalk';
import { part01, part02 } from './index';

const testCases = [
  { part: part01, input: 'example1', expectedResult: 'dceacbed' },
  { part: part01, input: 'input', expectedResult: 'vvbgdvckbqrdkvcq' },
  { part: part02, input: 'example1', expectedResult: 'dceacbed' },
  { part: part02, input: 'example3', expectedResult: 'eacbedea' },
  { part: part02, input: 'example2', expectedResult: 'edebcaac' },
  { part: part02, input: 'input2', expectedResult: 'cqrkdgbvdgbvcqqb' },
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
