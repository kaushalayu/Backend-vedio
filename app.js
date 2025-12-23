import express from 'express';
import {createServer} from 'node:http'

import {Server} from 'socket.io'
import mongoose from "mongoose"
import cors from 'cors'
import intializeSocket from './Controller/socketio.js';
import userRoutes from './Router/users.route.js';



const app = express();
const server = createServer(app);
const io = intializeSocket(server);


// middlewares
app.use(cors());
app.use(express.json({limit:"40kb"}));
app.use(express.urlencoded({extended:true,limit:"40kb"}));
app.use("/api/v1/users",userRoutes);  // Api router set h bhai



app.set("port",(process.env.PORT || 8000)); // to set port with app
app.set("mongo_user");



async function connectDB() {
  try {
    await mongoose.connect("mongodb+srv://kaushalayush95:Ishu1274@vediocall.ui0vbqb.mongodb.net/");
    console.log("DB Connected");
  } catch (err) {
    console.log("DB Connection Failed:", err);
  }
}

connectDB();






server.listen(app.get("port"),()=>{
    console.log(`server is listining on port`)
})


