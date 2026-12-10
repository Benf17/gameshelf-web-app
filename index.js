const express = require("express");
const app = express();
require("dotenv").config();

app.use(express.json());

const userRoutes = require("./server/routes/user.js");
const gameRoutes = require("./server/routes/game.js");
const userGameRoutes = require("./server/routes/user_game.js");
const igdbRoutes = require("./server/routes/igdb.js");

//CORS middleware
app.use(function(req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");  
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");  
  next();
});

app.use("/user", userRoutes);
app.use("/game", gameRoutes);
app.use("/userGame", userGameRoutes);
app.use("/igdb", igdbRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server started on port ${PORT}!!`));

