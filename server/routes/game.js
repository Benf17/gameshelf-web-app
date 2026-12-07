const express = require("express");
const router = express.Router();
const Game = require("../models/game.js");

router.get("/getGameById/:game_id", async (req, res) => {
    try {
        const game = await Game.getGameById(req.params.game_id);

        if(!game) return res.status(404).json({ message: "Game not found"});

        res.json(game);
    } catch (error){
        res.status(500).json({ message: error.message });
    }
});

router.post("/createGame", async (req, res) => {
    try {
        const game_id = await Game.createGame(req.body);

        res.status(201).json({ game_id: game_id });

    } catch (error){
        if(error.code ==="ER_DUP_ENTRY"){
            return res.status(409).json({ message: "Game already exists "});
        }

        res.status(500).json({ message: error.message });
    }
});

module.exports = router;