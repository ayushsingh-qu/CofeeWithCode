import express from 'express'
import { adminAuth } from '../middelWare/adminAuth.js'
import { userAuth } from '../middelWare/userAuth.js'
import { createProblem, updateProblem, deleteProblem, getAllProblem, getProblem, getSolvedProblem, allSubmission } from '../controllers/problemAuthentication.js'

const problemRouter = express.Router()

//Create a problem only admin
problemRouter.post('/create', adminAuth, createProblem)

//update a problem only admin
problemRouter.patch('/update/:id', adminAuth, updateProblem)

// //delete a problem only admin
problemRouter.delete('/delete/:id', adminAuth, deleteProblem)



// //fetch all problems both user and admin
problemRouter.get('/allProblem', userAuth, getAllProblem)

// //get the problem both user and admin
problemRouter.get('/problem/:id', userAuth, getProblem)

// //get solved problem both user and admin
problemRouter.get('/user/:id/solved', userAuth, getSolvedProblem)

//submitted Problemm
problemRouter.get('/allSubmission/:pid', userAuth, allSubmission)

export { problemRouter }