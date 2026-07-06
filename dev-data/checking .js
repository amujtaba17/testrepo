const fs = require("fs");

fs.readFile(`${__dirname}/dev-data/data.json`, "utf-8", (err, data) => {
  if (err) {
    console.log(err.message);
  }
  const productData = JSON.parse(data);

  console.log(productData);
});
