const express = require("express");
const router = express.Router();
const User = require("../models/user.js");

router.get("/getAllUsers", async (req, res) => {
    try {
        const users = await User.getAllUsers();
        res.json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error retrieving users" });
    }
});

router.post("/register", async (req, res) => {
    try {
        const  user = await User.register(req.body);
        res.json({...user, password: undefined});
    } catch (error){
        res.status(500).json({ message: error.message });
    }
});

router.post("/login", async (req, res) => {
    try {
        const user = await User.login(req.body);
        res.json({...user, password: undefined});
    } catch (error){
        res.status(500).json({ message: error.message});
        
    }
});


router.put("/updateUsername", async (req, res) => {
    try {
        const user = await User.updateUsername(req.body.user_id, req.body.username);
        res.json(user);
    } catch (error){
        res.status(500).json({ message: error.message });
    }
});

router.delete("/deleteAccount", async (req, res) => {
    try {
        const result = await User.deleteAccount(req.body.user_id);
        res.json(result);
    } catch (error){
        res.status(500).json({ message: error.message });
    }
})

module.exports = router;