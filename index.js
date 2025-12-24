require('dotenv').config();
const express = require('express');
const app = express();
const connectDB = require('./config/db.js');
connectDB();

const cors = require('cors')

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const userRouter = require('./routes/userRoutes.js');

app.get("/", (req, res) => {
    res.send("Welcome to REST API....");
});

app.use('/api/users', userRouter)

module.exports = app;