const db = require("./db_connect.js");
const Game = require("./game.js");

async function createTable(){
    const sql = `CREATE TABLE IF NOT EXISTS user_game(
        user_id INT,
        game_id INT,
        playtime INT NOT NULL DEFAULT 0 CHECK(playtime >= 0),
        status ENUM('Backlog', 'Playing', 'Completed', 'Dropped') NOT NULL,
        rating TINYINT UNSIGNED NULL CHECK (rating BETWEEN 1 AND 5),
        comment VARCHAR(255),
        platform VARCHAR(255) NOT NULL,
        PRIMARY KEY(user_id, game_id),
        CONSTRAINT fk_user_game_user FOREIGN KEY(user_id) REFERENCES user(user_id),
        CONSTRAINT fk_user_game_game FOREIGN KEY(game_id) REFERENCES game(game_id)
    )`;

    await db.query(sql);
}

createTable();

// get a user's game from library
async function getUserGame(user_id, game_id){
    const sql = `SELECT * FROM user_game WHERE user_id = ? AND game_id = ?`;

    const result = await db.query(sql, [user_id, game_id]);

    return result[0];
}

// add game to library
async function addGameToLibrary(user_id, gameData){
    const cgame = await Game.getGameByApiId(gameData.api_id);

    let game_id;

    if(cgame) {
        game_id = cgame.game_id;
    } else{
        game_id = await Game.createGame(gameData);
    }

    const userGame = await getUserGame(user_id, game_id);

    if(userGame) throw Error("Game is already in your library");

    const sql = `INSERT INTO user_game(user_id, game_id, playtime, status, rating, comment, platform)
    VALUES (?, ?, ?, ?, ?, ?, ?)`;

   await db.query(sql, [
    user_id,
    game_id,
    gameData.playtime,
    gameData.status,
    gameData.rating,
    gameData.comment,
    gameData.platform
   ]);
   
   return getUserGame(user_id, game_id);
}

// delete game from user library
async function deleteUserGame(user_id, game_id){
    const sql = `DELETE FROM user_game WHERE user_id = ? AND game_id = ?`;

    const result = await db.query(sql, [user_id, game_id]);

    if(result.affectedRows === 0){
        const error = new Error("Game not found in user library");
        error.status = 404;
        throw error;
    }
    
    return { message: "Game deleted successfully from your library" };
}

// update a game's stats from user's library
async function updateGameStats(user_id, game_id, updatedStats){
    const sql = `UPDATE user_game SET
        playtime = ?,
        status = ?,
        rating = ?,
        comment = ?,
        platform = ?
        WHERE user_id = ? AND game_id = ?
    `
    await db.query(sql, [
        updatedStats.playtime,
        updatedStats.status,
        updatedStats.rating,
        updatedStats.comment,
        updatedStats.platform,
        user_id,
        game_id
    ])

    const gameStats = await getUserGame(user_id, game_id);

    if (!gameStats) {
        const error = new Error("Game no longer in your library")
        error.status = 404;
        throw error;
    } 

    return gameStats;
}
    
module.exports = { getUserGame, addGameToLibrary, deleteUserGame, updateGameStats }