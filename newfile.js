const { error } = require("console");
const fs = require("fs/promises");

const { readFile } = require("fs/promises");

// console.log("reading the file");

// console.log(file);

//Functionally defining it

async function reading() {
  try {
    let read = await fs.readFile("./ftext files/dummy.txt", "utf-8");
    console.log(read);
    return;
  } catch (err) {
    console.log(err.message);
  }
}

reading();
