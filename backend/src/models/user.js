import mongoose from "mongoose";
import { Schema } from "mongoose";
import jwt from 'jsonwebtoken';
import {problem} from './problem.js'
const userSchema = new Schema({
 firstName:{
    type:String,
    required: true,
    minLength:3,
    maxLength:20

  },

  lastName:{
    type:String,
    minLength:1,
    maxLength:15
  },

  age:{
    type:Number,
    min:10,
    max:90,
    
  },

  gender:{
    type:String,
    lowerCase:true,
    enum:['male','female','other'] 
  },

  password:{
    type:String,
    required: true
  },

  emailId:{
    type:String,
    required: true,
    unique:true,
    trim: true,
    lowerCase:true,
    immutable:true
  },

  role:{
   type:String,
   enum:['user','admin'],
   default:'user'
  },

  problemSolved:{
    type:[{
      type:Schema.Types.ObjectId,
      ref:'problem'
    }]
  },

  photo:{
    type:String,
    default:"this is default photo link"

  }

},{timestamps:true}) 

userSchema.methods.getJWT = function(){
  const ans = jwt.sign({emailId:this.emailId , _id:this._id , role:this.role},process.env.AUTH_KEY,{expiresIn:'2d'})   
  console.log("new token generated")
  return ans;
}
//isme pre post do function bna sakte hai , pre hamara pahle chalega aur post hamra baad me chalega
userSchema.post('findOneAndDelete' , async function (userInfo) {
  if(userInfo){
    await mongoose.model('submission').deleteMany({userId:userInfo._id})
  }
})

const user = mongoose.model("user",userSchema)

export {user}
   