const http = require("http");
const url = require("url");
const fs = require("fs");

const data = fs.readFileSync("./dev-data/data.json", "utf-8");
let dataObj = JSON.parse(data);

const server = http.createServer((req, res) => {
  const pathName = req.url;

  if (pathName === "/") {
    res.end("You are on homr page");
  } else if (pathName === "/overview" || pathName === "/root") {
    res.end("You are on overview page");
  } else if (pathName === "/product") {
    res.end("You or on product page");
  } else if (pathName === "/api") {
    res.end(data);
  } else {
    res.writeHead(404);
    // WriteHead used to define status code sended before sending response
    res.end("<h1>Page not found 404</h1>");
  }
});

server.listen(8000, "localhost", () => {
  console.log("server is running");

});



console.log("ye chnages k bad wala code hai")

console.log("Ye ek or console.log hai jo k main branch me jayga")