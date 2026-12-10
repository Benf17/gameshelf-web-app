const express = require("express");
const router = express.Router();
const UserGame = require("../models/user_game.js");

// route to add a game to the user's library
router.post("/addGameToLibrary", async (req, res) => {
    try {
        const libraryGame = await UserGame.addGameToLibrary(req.body.user_id, req.body);

        res.status(201).json(libraryGame);
    } catch(error) {
        res.status(500).json({ message: error.message });
    }
});

// route to get the user's game stats
router.get("/getUserGameStats/:user_id/:game_id", async (req, res) => {
    try {
        const gameStats = await UserGame.getUserGame(req.params.user_id, req.params.game_id);

        if (!gameStats) return res.status(404).json({ message: "Game not found in user library" });
        res.status(200).json(gameStats);
    } catch (error) {
        res.status(500).json({ message: error.message});
    }
});

// route to update user game stats
router.put("/updateUserGameStats/:user_id/:game_id", async (req, res) => {
    try {
        const updatedStats = await UserGame.updateGameStats(req.params.user_id, req.params.game_id, req.body);

        res.json(updatedStats);
    } catch (error) {
        res.status(error.status || 500).json({ message: error.message });
    }
});

// route to delete a game from the user's library
router.delete("/deleteUserGame/:user_id/:game_id", async (req, res) => {
    try {
        const result = await UserGame.deleteUserGame(req.params.user_id, req.params.game_id);

        res.json(result);
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message
        });
    }
});

module.exports = router;