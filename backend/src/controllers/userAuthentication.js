import { user } from "../models/user.js";
import { valid ,  logValid } from "../utils/validate.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { client } from "../config/redis.js";
import {submission} from "../models/submission.js";


const register = async (req,res)=>{
 try{
  req.body.role = 'user'  //koi bhi ho is route se as a user hi register hoga
  valid(req.body)
  const {password} = req.body
  
  req.body.password = await bcrypt.hash(password , 10)
  
  const users = await  user.create(req.body)

  const token = users.getJWT(); 
      res.cookie('token',token) 

   const reply = {
    firstName:users.firstName,
    emailId:users.emailId,
    _id:users._id,
    auth:true

  }    
      
  res.status(201).json({
      user:reply,
      message: "user  registered successfully ✅"
      
    })

 }catch(err){
  console.log(err) 
  res.status(400).send({
    Error:err.message
  })
 }
}

const adminRegister = async (req,res)=>{
 try{
  valid(req.body)

  const {password} = req.body
  
  req.body.password = await bcrypt.hash(password , 10)
  
  await  user.create(req.body)

      
  res.status(201).send({
      message: "You are registered by an Admin now login first to access your account✅"
    })

 }catch(err){
  console.error(err);
  
  res.status(400).send({
    Error:err.message
  })
 }
}

const login = async (req,res)=>{
 try{
  await logValid(req.body)
  const {emailId} = req.body
  const users = await user.findOne({emailId})

  const token = users.getJWT();
  const reply = {
    firstName:users.firstName,
    emailId:users.emailId,
    _id:users._id,
    auth:true

  }

  res.cookie('token',token)
  
  res.status(201).json({
      user:reply,
      message: "login successfully ✅"
    })

 }catch(err){
  console.error(err)
  res.status(400).send({
    Error:err.message
    
  })
 }
}

const logout = async (req,res)=>{
 try{
    const {token} = req.cookies
    const payload = jwt.decode(token)
    
    await client.set(`token:${token}`,'blocked')
    await client.expireAt(`token:${token}`,payload.exp)
    const reply ={
      auth:false
    }

    res.cookie('token', null , {expires: new Date( Date.now())})   
    res.send({
       user:reply,
       message: "Logged out successfully ✅"
    })

 }catch(err){
  console.error(err)
  res.status(400).send({
    Error:err.message
  })
 }
}

const profile = async (req,res)=>{
 try{
  const result = req.result
  res.status(200).send(result)

 }catch(err){
  res.status(500).end({
    Error:err.message
  })
 }
}

const deleteProfile = async (req,res)=>{
 try{
  const userId = req.result._id

  const isDeleted = await user.findByIdAndDelete(userId)
  // const subDeleted = await submission.deleteMany({userId}) isko hamne user Schema se hi delete kar diya hai

  res.status(200).send("your account and all submissions deleted succesfully ")

 }catch(err){
  res.status(500).send({
    Error:err.message + "internal server Error"
  })
 }
}

export {register ,login ,logout ,profile , adminRegister , deleteProfile} 
 