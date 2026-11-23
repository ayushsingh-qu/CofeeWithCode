import express from 'express'
import { register , login , logout , profile , adminRegister , deleteProfile, getDashboardData } from '../controllers/userAuthentication.js';
import { userAuth } from '../middelWare/userAuth.js';
import { adminAuth } from '../middelWare/adminAuth.js';

const AuthRouter = express.Router()

//register user
 AuthRouter.post('/register' , register);

//login
AuthRouter.post('/login',login)

//logout
AuthRouter.post('/logout',userAuth, logout);

// get profile 
AuthRouter.get('/profile',userAuth,profile);

// get dashboard stats
AuthRouter.get('/dashboard',userAuth,getDashboardData);

//admin register
AuthRouter.post('/admin',adminAuth,adminRegister);

//user profile delete
AuthRouter.delete('/deleteProfile',userAuth,deleteProfile);

//login se pahle user ko check karna
AuthRouter.get('/check',userAuth,(req,res)=>{
  try{
    let isAuthenticated=true  
    const {token} = req.cookies
    if(!token){
      isAuthenticated=false
    }
    const reply = {
    firstName:req.result?.firstName,
    emailId:req.result?.emailId,
    auth:isAuthenticated,
    _id:req.result?._id,
    role:req.result?.role

  }

  res.status(200).json({
    user:reply, 
    message:"this is valid user",
  })
  }catch(err){
    console.error(err)
  }
  
})

export {AuthRouter}   