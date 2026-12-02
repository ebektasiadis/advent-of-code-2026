const TOTAL_COLORS = 6;

/**
 *  Distance map between each letter pair
 *   - | r | o | y | g | b | v
 *   r | 6 | 1 | 2 | 3 | 4 | 5
 *   o | 5 | 6 | 1 | 2 | 3 | 4
 *   y | 4 | 5 | 6 | 1 | 2 | 3
 *   g | 3 | 4 | 5 | 6 | 1 | 2
 *   b | 2 | 3 | 4 | 5 | 6 | 1
 *   v | 1 | 2 | 3 | 4 | 5 | 6
 */

function parseInput(input: string) {
  return input.split('');
}

export function getDistance(colorKey1: string, colorKey2: string) {
  const colorsToPositions: Record<string, number> = {
    r: 1,
    o: 2,
    y: 3,
    g: 4,
    b: 5,
    v: 6,
  };

  const colorValue1 = colorsToPositions[colorKey1];
  const colorValue2 = colorsToPositions[colorKey2];

  if (!colorValue1 || !colorValue2) {
    throw new Error("Color value couldn't be calculated");
  }

  if (colorValue1 === colorValue2) {
    return TOTAL_COLORS;
  } else if (colorValue1 < colorValue2) {
    return colorValue2 - colorValue1;
  } else {
    return TOTAL_COLORS - (colorValue1 - colorValue2);
  }
}

export function part01(input: string): number {
  const parsedInput = parseInput(input);

  let distance = 0;
  let currentColor = 'r';

  parsedInput.forEach((color) => {
    distance += getDistance(currentColor, color);
    currentColor = color;
  });

  return distance;
}

export function part02(input: string): number {
  const parsedInput = parseInput(input);
  const colorSubstrings = new Array(TOTAL_COLORS).fill('');

  /**
   * We want to maximize the distance between each color.
   * We always start with "r", which is why it is at index 0.
   * Every color after "r" should start in the opposite order
   * to maximize the distance. To better understand
   * my approach, check the distance map note above.
   */
  const colorToIndex: Record<string, number> = {
    r: 0,
    o: 5,
    y: 4,
    g: 3,
    b: 2,
    v: 1,
  };

  parsedInput.forEach((color) => {
    const colorIndex = colorToIndex[color];

    if (colorIndex === undefined) {
      throw new Error("Color index couldn't be calculated");
    }

    colorSubstrings[colorIndex] += color;
  });

  let rearrangedInput = colorSubstrings.join('');

  return part01(rearrangedInput);
}
