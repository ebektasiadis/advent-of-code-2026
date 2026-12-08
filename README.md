# Advent of Code 2026 🎄

My personal solutions for [Advent of Code 2026](https://adventofcode.com), written in TypeScript and powered by [Bun](https://bun.sh).

> [!IMPORTANT]
> **NO AI Solution Repository**
> Every puzzle, algorithm, and line of solution code in this repository is written **100% by a human**—without AI code generation or LLM assistance.

## Tech Stack

- **Runtime & Test Runner:** [Bun](https://bun.sh) (`bun:test`)
- **Language:** TypeScript
- **Formatting:** Prettier

## Project Structure

```text
.
├── days/
│   ├── 01/
│   │   ├── inputs/
│   │   │   ├── example.txt   # Sample input from the puzzle description
│   │   │   └── input.txt     # Personal puzzle input (gitignored)
│   │   ├── index.test.ts     # Unit tests for example & puzzle inputs
│   │   └── index.ts          # Puzzle solutions (part01, part02)
│   └── ...
├── .gitignore
├── .prettierrc
├── bun.lock
├── package.json
├── README.md
└── tsconfig.json
```

## Setup & Running Tests

1. Install dependencies:

   ```bash
   bun install
   ```

2. Add your personal puzzle input from [adventofcode.com](https://adventofcode.com) to `days/<day>/inputs/input.txt` (excluded from Git per AoC guidelines).

3. Run tests:
   ```bash
   # Run all days
   bun test

   # Run a specific day
   bun test days/01
   ```

## Progress

| Day | Puzzle                                       | Part 1 | Part 2 |
| :-: | :------------------------------------------- | :----: | :----: |
| 01  | [Day 1](https://adventofcode.com/2026/day/1) |   ⭐   |   ⭐   |
| 02  | [Day 2](https://adventofcode.com/2026/day/2) |   ⭐   |   ⭐   |
| 03  | [Day 3](https://adventofcode.com/2026/day/3) |   ⭐   |   ⭐   |
| 04  | [Day 4](https://adventofcode.com/2026/day/4) |   ⭐   |   ⭐   |
| 05  | [Day 5](https://adventofcode.com/2026/day/5) |   ⭐   |   ⭐   |
| 06  | [Day 6](https://adventofcode.com/2026/day/6) |   ⭐   |   ⭐   |
| 07  | [Day 7](https://adventofcode.com/2026/day/7) |   -    |   -    |
| 08  | [Day 8](https://adventofcode.com/2026/day/8) |   ⭐   |   ⭐   |
