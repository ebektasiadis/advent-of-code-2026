function parseInput(input: string): string[] {
  return input.split(' ');
}

export function appendNumber(currentNumber: number, newNumber: number) {
  const newNumberDigits = newNumber.toString().length;
  return currentNumber * Math.pow(10, newNumberDigits) + newNumber;
}

export function multiplyNumber(currentNumber: number, newNumber: number) {
  return currentNumber * newNumber;
}

export function divideNumber(currentNumber: number, newNumber: number) {
  return Math.floor(currentNumber / newNumber);
}

export function replaceDigitsInNumber(
  currentNumber: number,
  oldNumber: number,
  newNumber: number
) {
  return parseInt(
    currentNumber.toString().replaceAll(`${oldNumber}`, `${newNumber}`)
  );
}

export function convertToOctNumber(currentNumber: number) {
  return parseInt(currentNumber.toString(8));
}

export function removeLastNumber(currentNumber: number) {
  if (currentNumber < 10) {
    return 0;
  }

  return Math.floor(currentNumber / 10);
}

export function useButton(currentNumber: number, button: string) {
  const buttonContent = button.substring(1, button.length - 1);

  const operationsMap = [
    {
      expression: /oct/,
      fn: convertToOctNumber,
    },
    {
      expression: /bksp/,
      fn: removeLastNumber,
    },
    {
      expression: /([0-9]*)->([0-9]*)/,
      fn: replaceDigitsInNumber,
    },
    {
      expression: /\/([0-9]*)/,
      fn: divideNumber,
    },
    {
      expression: /\*([0-9]*)/,
      fn: multiplyNumber,
    },
    {
      expression: /([0-9]*)/,
      fn: appendNumber,
    },
  ];

  const operation = operationsMap.find(({ expression }) =>
    expression.test(buttonContent)
  );

  if (!operation) {
    return currentNumber;
  }

  const [, ...operationArgs] = operation.expression.exec(buttonContent) ?? [];

  const operationParsedArgs: typeof operation.fn.arguments = [
    currentNumber,
    ...operationArgs.map((v) => parseInt(v)),
  ] as typeof operation.fn.arguments;

  return operation.fn.apply(null, operationParsedArgs);
}

export function part01(input: string): number {
  const parsedInput = parseInput(input);
  const numbers = new Set<number>();

  function dfs(currentNumber: number, depth: number, operations: string[]) {
    if (depth > 3) {
      return;
    }

    for (let i = 0; i < operations.length; i++) {
      const newNumber = useButton(currentNumber, operations[i]!);
      numbers.add(newNumber);
      dfs(newNumber, depth + 1, operations);
    }
  }

  dfs(0, 1, parsedInput);

  return numbers
    .keys()
    .toArray()
    .reduce((prev, curr) => prev + curr, 0);
}

export function part02(input: string): number {
  const parsedInput = parseInput(input);
  const numbers = new Set<number>();

  function dfs(currentNumber: number, operations: string[], str = '') {
    if (numbers.has(currentNumber) || currentNumber.toString().length > 4) {
      return;
    }

    numbers.add(currentNumber);

    for (let i = 0; i < operations.length; i++) {
      const newNumber = useButton(currentNumber, operations[i]!);
      dfs(newNumber, operations, str + operations[i]);
    }
  }

  dfs(0, parsedInput);

  return numbers
    .keys()
    .toArray()
    .reduce((prev, curr) => prev + curr, 0);
}
