function parseInput(input: string): string[] {
  return input.split('\n');
}

function getConnectionMap(connections: string[]) {
  const connectionMap = new Map<string, Set<string>>();

  connections.forEach((connection) => {
    const [beforeDash, afterDash] = connection.split('-');
    const connectionEnd = afterDash?.split(',');

    connectionEnd?.forEach((c) => {
      if (!beforeDash) {
        return;
      }

      if (!connectionMap.has(beforeDash)) {
        connectionMap.set(beforeDash, new Set());
      }

      if (!connectionMap.has(c)) {
        connectionMap.set(c, new Set());
      }

      connectionMap.get(beforeDash)?.add(c);
      connectionMap.get(c)?.add(beforeDash);
    });
  });
  return connectionMap;
}

function getGrid(connections: string[]) {
  const connectionMap = getConnectionMap(connections);

  const gridSize = Math.floor(Math.sqrt(connectionMap.size));
  const grid = Array.from(Array(gridSize), () =>
    new Array(gridSize).fill(undefined)
  );

  const startingConnection = connectionMap
    .entries()
    .find(([, value]) => value.size === 2)!;

  const startingConnectionValues = [
    startingConnection[0],
    ...startingConnection[1],
  ];

  grid[0]![0] = startingConnectionValues[0]!;
  grid[0]![1] = startingConnectionValues[1]!;
  grid[1]![0] = startingConnectionValues[2]!;
  const used = new Set<string>(startingConnectionValues);

  for (let i = 0; i < gridSize - 1; i++) {
    for (let j = 0; j < gridSize - 1; j++) {
      if (!grid[i]![j + 1]) {
        grid[i]![j + 1] = connectionMap
          .get(grid[i]![j])
          ?.values()
          .find((v) => !used.has(v));

        used.add(grid[i]![j + 1]);
      }

      if (!grid[i + 1]![j]) {
        grid[i + 1]![j] = connectionMap
          .get(grid[i]![j])
          ?.values()
          .find((v) => !used.has(v));

        used.add(grid[i + 1]![j]);
      }

      let r = grid[i]![j + 1];
      let b = grid[i + 1]![j];

      const rb = connectionMap
        .get(r)
        ?.values()
        .find((v) => !used.has(v) && connectionMap.get(b)?.has(v));

      grid[i + 1]![j + 1] = rb;
      used.add(rb!);
    }
  }

  return grid;
}

export function part01(input: string): number {
  const parsedInput = parseInput(input);
  const grid = getGrid(parsedInput);

  return parseInt(
    grid[Math.floor(grid.length / 2)]![Math.floor(grid.length / 2)]
  );
}

export function part02(input: string): string {
  const parsedInput = parseInput(input);
  let grid = getGrid(parsedInput);

  grid = grid.map((row) => row.toReversed());

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid.length; j++) {
      if (grid[i]![j] === '2026') {
        return [i + 20, j + 26].join(',');
      }
    }
  }

  return '0,0';
}
