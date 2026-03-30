import jwt from 'jsonwebtoken'
import { user } from '../models/user.js'
import { client } from '../config/redis.js'

const adminAuth = async (req,res,next)=>{
  try{
    const {token} = req.cookies
     if(!token)
       throw new Error("token is not present")

    const data = jwt.verify(token, process.env.AUTH_KEY)
    const {emailId} = data

     if(!(data.role ==='admin'))
       throw new Error("You are not an admin")
     
     if(!emailId)
       throw new Error('emailid is not prsent')
 
    const result = await user.findOne({emailId});
      if(!result)
        throw new Error('user is not present in the database')

    const {role} = result
      if(!(role==='admin'))
        throw new Error("Only Admin Can access")

    const isBlocked = await client.exists(`token:${token}`)
       if(isBlocked)
          throw new Error("Please Login Your Token is expired")

  req.result= result 
  req.emailId = emailId
  
  next();  

  }catch(err){
    res.status(400).send({
      Error:err.message
    })
  }
}

export {adminAuth}