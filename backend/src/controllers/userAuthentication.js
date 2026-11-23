import { user } from "../models/user.js";
import { valid ,  logValid } from "../utils/validate.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { client } from "../config/redis.js";
import {submission} from "../models/submission.js";
import { problem } from "../models/problem.js";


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
    auth:true,
    role:users.role || 'user'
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
  const users = await logValid(req.body)

  const token = users.getJWT();
  const reply = {
    firstName:users.firstName,
    emailId:users.emailId,
    _id:users._id,
    auth:true,
    role:users.role || 'user'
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

const getDashboardData = async (req, res) => {
  try {
    const userId = req.result._id;

    const currentUser = await user.findById(userId).populate('problemSolved');
    const userSubmissions = await submission.find({ userId })
      .populate('problemId', 'title difficulty tags')
      .sort({ createdAt: -1 });

    const allProblems = await problem.find({}).select('title difficulty tags');
    const totalProblems = allProblems.length;

    const acceptedSubmissions = userSubmissions.filter(s => s.status?.toLowerCase() === 'accepted');

    const solvedProblemIdSet = new Set();
    if (currentUser?.problemSolved) {
      currentUser.problemSolved.forEach(p => {
        if (p?._id) solvedProblemIdSet.add(p._id.toString());
        else if (p) solvedProblemIdSet.add(p.toString());
      });
    }
    acceptedSubmissions.forEach(s => {
      if (s.problemId?._id) solvedProblemIdSet.add(s.problemId._id.toString());
      else if (s.problemId) solvedProblemIdSet.add(s.problemId.toString());
    });

    const solved = solvedProblemIdSet.size;

    let easySolved = 0, mediumSolved = 0, hardSolved = 0;
    let easyTotal = 0, mediumTotal = 0, hardTotal = 0;
    const topicSolvedMap = {};
    const topicTotalMap = {};

    allProblems.forEach(p => {
      const diff = (p.difficulty || 'easy').toLowerCase();
      if (diff === 'easy') easyTotal++;
      else if (diff === 'medium') mediumTotal++;
      else if (diff === 'hard') hardTotal++;

      if (Array.isArray(p.tags)) {
        p.tags.forEach(t => {
          topicTotalMap[t] = (topicTotalMap[t] || 0) + 1;
        });
      }

      if (solvedProblemIdSet.has(p._id.toString())) {
        if (diff === 'easy') easySolved++;
        else if (diff === 'medium') mediumSolved++;
        else if (diff === 'hard') hardSolved++;

        if (Array.isArray(p.tags)) {
          p.tags.forEach(t => {
            topicSolvedMap[t] = (topicSolvedMap[t] || 0) + 1;
          });
        }
      }
    });

    const totalSubmissions = userSubmissions.length;
    const accuracy = totalSubmissions > 0
      ? Math.round((acceptedSubmissions.length / totalSubmissions) * 100)
      : (solved > 0 ? 100 : 0);

    const recent = userSubmissions.slice(0, 6).map(s => ({
      title: s.problemId?.title || 'Coding Problem',
      status: s.status === 'accepted' ? 'Accepted' : (s.status || 'Attempted'),
      language: s.language || 'javascript',
      createdAt: s.createdAt,
      problemId: s.problemId?._id || s.problemId
    }));

    const topics = Object.keys(topicTotalMap).map(name => {
      const total = topicTotalMap[name] || 1;
      const count = topicSolvedMap[name] || 0;
      return {
        name: name.toUpperCase(),
        progress: Math.min(100, Math.round((count / total) * 100)),
        solved: count,
        total
      };
    });

    // Activity breakdown for heatmap
    const activityMap = {};
    userSubmissions.forEach(s => {
      if (s.createdAt) {
        const d = new Date(s.createdAt).toISOString().split('T')[0];
        activityMap[d] = (activityMap[d] || 0) + 1;
      }
    });

    // Calculate streak
    let streak = 0;
    const today = new Date();
    for (let i = 0; i < 365; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      if (activityMap[key] > 0) {
        streak++;
      } else if (i === 0) {
        continue;
      } else {
        break;
      }
    }

    res.status(200).json({
      stats: {
        solved,
        totalProblems,
        easy: easySolved,
        easyTotal,
        medium: mediumSolved,
        mediumTotal,
        hard: hardSolved,
        hardTotal,
        streak: streak || 1,
        accuracy,
        submissions: totalSubmissions
      },
      recent,
      topics: topics.length > 0 ? topics : [
        { name: "ARRAYS", progress: 0, solved: 0, total: 5 },
        { name: "DP", progress: 0, solved: 0, total: 5 },
        { name: "GRAPH", progress: 0, solved: 0, total: 5 },
        { name: "LINKEDLIST", progress: 0, solved: 0, total: 5 }
      ],
      activityMap
    });
  } catch (err) {
    console.error("Dashboard error:", err);
    res.status(500).json({ Error: err.message });
  }
};

export {register ,login ,logout ,profile , adminRegister , deleteProfile, getDashboardData} 
 