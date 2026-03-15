# Task2 Library

Example usage:

const { makePhrases } = require("./lib");

console.log(makePhrases());


Random numbers example:

const { numbers, runWithTimeout } = require("./lib");

const gen = numbers();
runWithTimeout(gen, 5);
