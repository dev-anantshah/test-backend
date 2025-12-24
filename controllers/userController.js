const User = require('../models/UserModel.js');

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find();

        res.status(200).json({
            message: "Users fetched successfully...",
            data: users,
            success: true
        });

    } catch (error) {
        console.log(error);
    }
}

const getSingleUsers = async (req, res) => {
    try {
        const id = req.params.id;
        const user = await User.findById(id);

        res.status(200).json({
            message: "Users fetched successfully...",
            data: user,
            success: true
        });
    } catch (error) {
        console.log(error);
    }
}

const addUser = async (req, res) => {
    try {
        const data = req.body;
        const newUser = await User.create(data);

        return res.status(201).json({
            message: "User registered successfully....",
            data: newUser,
            success: true,
        });
    } catch (error) {
        console.log(error);
        return res.json({
            success: false,
            message: error.message
        })
    }
}

const updateUser = async (req, res) => {
    try {
        const updateId = req.params.id;
        const updatedData = req.body;

        const updatedUser = await User.findByIdAndUpdate(updateId, updatedData, { new: true });

        return res.status(200).json({
            message: "User updated successfully....",
            data: updatedUser,
            success: true,
        });
    } catch (error) {
        console.log(error);
        return res.json({
            success: false,
            message: error.message
        })
    }
}

const deleteUser = async (req, res) => {
    try {
        const deleteId = req.params.id;
        const data = await User.findByIdAndDelete(deleteId);

        return res.status(200).json({
            message: "User deleted successfully....",
            data: data,
            success: true,
        });
    } catch (error) {
        console.log(error);
        return res.json({
            success: false,
            message: error.message
        })
    }
}

module.exports = {
    getAllUsers, addUser, updateUser, deleteUser, getSingleUsers
}