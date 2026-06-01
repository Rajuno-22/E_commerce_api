import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import userRoutes from './router/userRoutes.js'
import connectDB from './config/database.js';
dotenv.config();

connectDB();
const app = express();
const Port = process.env.PORT;
app.use(cors());
app.use(express.json());
app.use('/api/users', userRoutes);
app.get("/", (req, res) => {
    res.send("hello world!");
});

app.listen(Port, () =>{
    console.log(`server is running on port ${Port}`)
});
