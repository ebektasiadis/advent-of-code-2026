function parseInput(input: string) {
  const rows = input.split('\n');
  return {
    seed: rows[0]!.substring(6),
    passwordStart: parseInt(rows[1]!.substring(16)),
    passwordLength: parseInt(rows[2]!.substring(17)),
  };
}

function calculateDiscriminant(a: number, b: number, c: number) {
  const delta = Math.pow(b, 2) - 4 * a * c;

  const x1 = (-b + Math.sqrt(delta)) / 2;
  const x2 = (-b - Math.sqrt(delta)) / 2;

  return [x1, x2];
}

export function part01(input: string): string {
  const { seed, passwordStart, passwordLength } = parseInput(input);
  let result = seed;
  let step = 1;

  while (result.length < passwordStart + passwordLength) {
    const toAppend = result.substring(step - 1, 2 * step - 1);
    result += toAppend.split('').reverse().join('');
    step += 1;
  }

  return result.substring(
    passwordStart - 1,
    passwordStart + passwordLength - 1
  );
}

export function part02(input: string): string {
  const { seed, passwordStart, passwordLength } = parseInput(input);
  const passwordEnd = passwordStart + passwordLength;
  const passwordStartIdx = passwordStart - 1;
  const passwordEndIdx = passwordEnd - 1;

  const targetWindowStart = Math.ceil(
    calculateDiscriminant(1, 1, -2 * (passwordStart - seed.length))[0]!
  );

  const targetWindowEnd = Math.ceil(
    calculateDiscriminant(1, 1, -2 * (passwordEnd - seed.length))[0]!
  );

  const neededCharacters = 2 * (targetWindowEnd - 1);

  let result = seed;
  let step = 0;

  while (result.length <= neededCharacters) {
    const toAppend = result.substring(step, 2 * step + 1);
    result += toAppend.split('').reverse().join('');
    step++;
  }

  if (targetWindowStart !== targetWindowEnd) {
    const preLastWindow = targetWindowStart;
    const lastWindow = targetWindowEnd;

    const preLastWindowContent = result
      .substring(preLastWindow - 1, 2 * (preLastWindow - 1) + 1)
      .split('')
      .reverse()
      .join('');

    const lastWindowContent = result
      .substring(lastWindow - 1, 2 * (lastWindow - 1) + 1)
      .split('')
      .reverse()
      .join('');

    const lastTwoWindowsContent = preLastWindowContent + lastWindowContent;

    const offset = seed.length + ((preLastWindow - 1) * preLastWindow) / 2;

    return lastTwoWindowsContent.slice(
      passwordStartIdx - offset,
      passwordEndIdx - offset
    );
  }
  const lastWindow = targetWindowEnd;

  const lastWindowContent = result
    .substring(lastWindow - 1, 2 * (lastWindow - 1) + 1)
    .split('')
    .reverse()
    .join('');

  const n = lastWindow - 1;
  const offset = seed.length + (n * (n + 1)) / 2;

  return lastWindowContent.slice(
    passwordStartIdx - offset,
    passwordEndIdx - offset
  );
}
