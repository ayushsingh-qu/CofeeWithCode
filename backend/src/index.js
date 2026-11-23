import express from 'express'
import cookieParser from 'cookie-parser'
import 'dotenv/config'; 
import mongoose from 'mongoose';
import { client } from './config/redis.js';
import { AuthRouter } from './routes/userRoutes.js';
import { problemRouter } from './routes/problemRoutes.js';
import {notesRouter} from './routes/notesRoutes.js'
import {chatRouter} from './routes/chatRoutes.js'
import cors from 'cors'; 

  
const app = express();     
app.use(cors({
  origin:'http://localhost:5173',  // agar ham origin '*' set kar dete hai to koi bhi hamare backend ke api ko use kar sakta hai
  credentials:true
}))
app.use(express.json()); 
app.use(cookieParser());

app.use("/problem",problemRouter)
app.use('/user',AuthRouter)
app.use('/notes',notesRouter)
app.use('/chat',chatRouter)


const connections = async ()=>{
  try{
    await client.connect();
      console.log("connected to redis")
  
  await mongoose.connect(process.env.DB_KEY)
      console.log("connected to mongoose")
   
    
   app.listen(process.env.PORT,()=>{
     console.log("server listining at port number :" + process.env.PORT)
    })

  }catch(err){ 
    console.log("Error: connectio nahi ho raha hai => "+err); 
  }      
}    

connections();   



