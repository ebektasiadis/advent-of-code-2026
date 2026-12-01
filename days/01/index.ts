import Heap from 'heap-js';

function parseInput(input: string) {
  return input.split('\n').map((v) => parseInt(v));
}

export function part01(input: string): number {
  const parsedInput = parseInput(input);
  const counts = new Map<number, number>();

  parsedInput.forEach((v) => {
    counts.set(v, (counts.get(v) ?? 0) + 1);
  });

  const maxHeap = new Heap({
    compare: (a: number[], b: number[]) => b[1]! - a[1]!,
  });

  maxHeap.init(counts.entries().toArray());

  return maxHeap.top(3).reduce((prev, curr) => (curr?.[0] ?? 1) * prev, 1);
}

export function part02(input: string): number {
  const parsedInput = parseInput(input);
  const counts = new Map<number, number>();

  parsedInput.forEach((v) => {
    counts.set(v, (counts.get(v) ?? 0) + 1);
  });

  const minHeap = new Heap({
    compare: (a: number[], b: number[]) => a[1]! - b[1]!,
  });

  minHeap.init(counts.entries().toArray());

  return minHeap.top(3).reduce((prev, curr) => (curr?.[0] ?? 1) * prev, 1);
}
