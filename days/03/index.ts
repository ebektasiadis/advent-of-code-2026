function parseInput(input: string): string[][] {
  return input.split('\n').map((row) => row.split(''));
}

export function part01(input: string): number {
  const parsedInput = parseInput(input);
  const gridSize = parsedInput.length;

  let result = 0;

  for (let x = 0; x < gridSize; x++) {
    for (let y = 0; y < gridSize; y++) {
      if (parsedInput[x]![y] !== '#') {
        continue;
      }

      for (let j = y + 1; j < gridSize; j++) {
        if (parsedInput[x]![j] !== '#') {
          continue;
        }

        const distY = j - y;

        if (x + distY >= gridSize || y + distY >= gridSize) {
          continue;
        }

        if (parsedInput[x + distY]![y] !== '#') {
          continue;
        }

        if (parsedInput[x + distY]![y + distY] !== '#') {
          continue;
        }

        result += 1;
      }
    }
  }

  return result;
}

export function part02(input: string): number {
  const parsedInput = parseInput(input);
  const gridSize = parsedInput.length;

  let result = part01(input);

  for (let x = 0; x < gridSize; x++) {
    for (let y = 0; y < gridSize; y++) {
      if (parsedInput[x]![y] !== '#') {
        continue;
      }

      for (let i = x + 1; i < gridSize; i++) {
        for (let j = y + 1; j < gridSize; j++) {
          if (parsedInput[i]![j] !== '#') {
            continue;
          }

          const distX = i - x;
          const distY = j - y;

          if (distX > y) {
            continue;
          }

          if (
            x + distY >= gridSize ||
            y - distX < 0 ||
            parsedInput[x + distY]![y - distX] !== '#'
          ) {
            continue;
          }

          if (
            x + distX + distY >= gridSize ||
            y + distY - distX >= gridSize ||
            parsedInput[x + distX + distY]![y + distY - distX] !== '#'
          ) {
            continue;
          }

          result += 1;
        }
      }
    }
  }
  return result;
}
