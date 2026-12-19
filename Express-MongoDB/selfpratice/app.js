const fs = require("fs");

fs.writeFileSync("copy.txt","Hello from laxmi Welcome to my copt.txt")

const data = fs.readFileSync("copy.txt","utf8");

console.log(data);