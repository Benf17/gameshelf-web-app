const db = require("./db_connect.js");
const bcrypt = require("bcrypt");

async function createTable(){
    const sql = `CREATE TABLE IF NOT EXISTS user(
        user_id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) NOT NULL UNIQUE,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL
    )`;

    await db.query(sql);
}

createTable();

// Check if user exists
async function userExists(user){
    const sql = `SELECT * FROM user WHERE username = ? OR email = ?`;

    const cuser = await db.query(sql, [user.username, user.email]);
    return cuser[0];
}

// Create/Register function
async function register(user){
    const cuser = await userExists(user);
    if(cuser) throw Error("Username or Email already in use!");

    const hashedPassword = await bcrypt.hash(user.password, 10);

    const sql = `INSERT INTO user(username, email, password) VALUES (?, ?, ?)`;
    await db.query(sql, [user.username, user.email, hashedPassword]);

    const newUser = await userExists(user);
    return newUser;
}

//Read/Login function 
async function login(user){
    const cuser = await userExists(user);
    if(!cuser) throw Error("Username or email does not exist");

    const match = await bcrypt.compare(user.password, cuser.password);
    if(!match) throw Error("Incorrect password");

    return cuser;
}

async function getAllUsers() {
    const sql = "SELECT user_id, username FROM user";
    const users = await db.query(sql, []);

    return users;
}

module.exports = { getAllUsers, login, register };