import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Peanuts in Coke is just salted caramel with bubbles and a crunch: salt tames the sugar, fizz cuts the fat, and your drink doubles as your snack.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
