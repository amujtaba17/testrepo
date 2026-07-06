const fs = require("fs");

fs.writeFile(
  "./ftext files/jawad.txt",
  "This fileis written using fs module",
  "utf-8",
  (err, data) => {
    if (err) {
      console.log(err.message);
    }
  },
);
