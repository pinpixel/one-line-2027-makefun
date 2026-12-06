import { mkdirSync, writeFileSync } from "node:fs";

// One line about 2027: a bold Bitcoin-and-AI prediction for the year ahead.
const line = "In 2027 Bitcoin trades at $210,000, gold at $6,400, and the highest-paid employee at every major bank is an AI agent that has never once asked for a raise.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
