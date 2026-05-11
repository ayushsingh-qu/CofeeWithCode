import jwt from 'jsonwebtoken'
import { user } from '../models/user.js'
import { client } from '../config/redis.js'

const userAuth = async (req,res,next)=>{
  try{
    const {token} = req.cookies
     if (!token) {
     req.result = null;
    return next();
  }     
    
    const data = jwt.verify(token, process.env.AUTH_KEY)
    const {emailId , role} = data

     if(!emailId)
       throw new Error('emailid is not prsent')
 
    const result = await user.findOne({emailId}).select('-password');
      if(!result) 
        throw new Error('user is not present in the database')
 
    const isBlocked = await client.exists(`token:${token}`)
       if(isBlocked)
          throw new Error("Please Login Your Token is expired")

  req.result= result 
  req.emailId = emailId  
  
  next();  

  }catch(err){
    console.log(err)
    res.status(400).send({
      Error:err.message
    })
  }
}

export {userAuth}
 