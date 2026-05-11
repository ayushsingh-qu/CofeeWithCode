import express from 'express'
import { adminAuth } from '../middelWare/adminAuth.js';
import { userAuth } from '../middelWare/userAuth.js';

const notesRouter = express.Router();

// creating notes only admin
notesRouter.post('/create', adminAuth)

//deleting notes only admin
notesRouter.delete('/delete/:id', adminAuth)

//get all notes
notesRouter.get('/getNotes',userAuth)  

//get a notes
notesRouter.get('/get/:id' , userAuth)

export {notesRouter}