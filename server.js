//1 kirish  
console.log("Web serverni boshlash");
const express = require("express");
const app = express();
const http = require("http");
const fs = require("fs");

let user;
fs.readFile("database/user", "utf-8", (err, data) => {
  if (err) {
    console.log('error',err);
  } else {
    user = JSON.parse(data); 
  }
});

// static papkaga bog'lash
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended: true}));

//2 sessionga bog'liq code

//3 views code
app.set("views", "views");
app.set("view engine", "ejs");

//4 routing code
app.post("/create-item", (req, res) => {
// todo:code with db here
});
app.get('/author', (req, res) => {
  res.render("author", {user: user});
});
app.get("/", function(req, res) {
  res.render("harid");
});
 
const server = http.createServer(app);
let PORT = 3000
server.listen(PORT, function() {
  console.log(`server ${PORT} chi portda ishga tushdi`);
});

