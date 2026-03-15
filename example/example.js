console.log("Program started");

const { makePhrases, numbers, runWithTimeout } = require("../lib/index");

console.log("Random phrase:");
console.log(makePhrases());

console.log("-----");

const gen = numbers();
runWithTimeout(gen, 5);