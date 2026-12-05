function parseInput(input: string): string[] {
  return input.split('\n');
}

function isBucketSizeValid(row: string, bucketSize: number) {
  const totalBuckets = Math.ceil(row.length / bucketSize);

  for (
    let itemInBucketIndex = 0;
    itemInBucketIndex < bucketSize;
    itemInBucketIndex++
  ) {
    let lastSeenChar = '';
    for (let bucketIndex = 0; bucketIndex < totalBuckets; bucketIndex++) {
      const char = row[bucketIndex * bucketSize + itemInBucketIndex] ?? '?';

      if (char === '?') {
        continue;
      }

      if (lastSeenChar === '') {
        lastSeenChar = char;
      } else if (lastSeenChar !== char) {
        return false;
      }
    }
  }

  return true;
}

export function part01(input: string): number {
  const parsedInput = parseInput(input);

  let result = 0;

  parsedInput.forEach((row) => {
    for (let bucketSize = 1; bucketSize <= row.length; bucketSize++) {
      if (isBucketSizeValid(row, bucketSize)) {
        result += bucketSize;
        break;
      }
    }
  });

  return result;
}

export function part02(input: string): number {
  const parsedInput = parseInput(input);

  return part01(parsedInput.join(''));
}
