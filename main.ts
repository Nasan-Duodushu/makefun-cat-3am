const fs = require("node:fs");

const text: string =
  "wake up. the hallway is empty in a way i don't trust, and you are the only witness whose testimony counts.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text + "\n");
console.log(text.length);
