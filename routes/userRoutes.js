const express = require('express');
const { getAllUsers, addUser, updateUser, deleteUser, getSingleUsers } = require('../controllers/userController');
const router = express.Router();

router
.get("/", getAllUsers)
.get("/:id", getSingleUsers)
.post("/", addUser)
.patch("/:id", updateUser)
.delete("/:id", deleteUser)


module.exports = router;