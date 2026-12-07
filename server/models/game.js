const db = require("./db_connect.js");

async function createTable(){
    const sql = `CREATE TABLE IF NOT EXISTS game(
        game_id INT AUTO_INCREMENT PRIMARY KEY,
        api_id INT NOT NULL UNIQUE,
        title VARCHAR(255) NOT NULL,
        cover VARCHAR(255) NOT NULL
    )`
    await db.query(sql);
}

createTable();

// get game by api id
async function getGameByApiId(api_id){
    const sql = `SELECT * FROM game WHERE api_id = ?`;
    const cgame = await db.query(sql, [api_id]);

    return cgame[0];
}

// create game in db
async function createGame(game){
    const sql = `INSERT INTO game(api_id, title, cover) VALUE (?, ?, ?)`;
    const result = await db.query(sql, [game.api_id, game.title, game.cover]);

    return result.insertId;
}

// get game by id
async function getGameById(game_id){
    const sql = `SELECT * FROM game WHERE game_id = ?`;
    const cgame = await db.query(sql, [game_id]);

    return cgame[0];
}

module.exports = { getGameByApiId, createGame, getGameById };