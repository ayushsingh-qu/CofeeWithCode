import express from 'express'
import { adminAuth } from '../middelWare/adminAuth.js';
import { userAuth } from '../middelWare/userAuth.js';
import { createNotes , getNotes , getOneNote , deleteById} from '../controllers/notes.controller.js';

const notesRouter = express.Router();

// creating notes only admin
notesRouter.post('/create', adminAuth , createNotes)

//deleting notes only admin      
notesRouter.delete('/:id', adminAuth , deleteById)

//get all notes  
notesRouter.get('',userAuth , getNotes)  

//get a notes  
notesRouter.get('/:id' , userAuth , getOneNote)

export {notesRouter}

