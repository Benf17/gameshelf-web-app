const express = require("express");
const router = express.Router();
const UserGame = require("../models/user_game.js");

router.post("/addGameToLibrary", async (req, res) => {
    try {
        const libraryGame = await UserGame.addGameToLibrary(req.body.user_id, req.body);

        res.status(201).json(libraryGame);
    } catch(error){
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;