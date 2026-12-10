const express = require("express");
const router = express.Router();
const igdb = require("../models/igdb.js");

router.get("/search", async (req, res) => {
    try {
        const search = req.query.search;

        if (typeof search !== "string" || !search.trim()) {
            return res.status(400).json({
                message: "Enter a game name"
            });
        }

        const games = await igdb.searchGames(search);

        res.json(games);
    } catch (error) {
        console.error(error);
        res.status(502).json({
            message: "Could not search games in IGDB"
        });
    }
});

module.exports = router;