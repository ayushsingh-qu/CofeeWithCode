import express from 'express'
import { userAuth } from '../middelWare/userAuth.js';
import { askAi } from '../controllers/chatController.js';

const chatRouter = express.Router();

// Ask AI — send message with history, get reply
chatRouter.post('/ask', userAuth, askAi)

export { chatRouter }
