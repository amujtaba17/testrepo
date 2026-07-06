const fs = require("fs");

let text = fs.readFileSync("./dummy.txt", "utf-8");

// console.log(text);

let textOut = `this text comes from ${text},\n created on ${Date.now()}`;

let write = fs.writeFileSync('Output.txt',textOut);

// console.log(textOut)
