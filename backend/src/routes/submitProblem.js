import express from 'express'
import { userAuth } from '../middelWare/userAuth';
import { submitCode } from '../controllers/userSubmission';

const submitRouter = express.Router();


submitRouter.post('/submit:id',userAuth ,submitCode )  