import { problem, problem } from "../models/problem";
import { submission } from "../models/submission";

const submitCode = async (req,res)=>{
try{

  const userId = req.result._id;
  const problemId = req.params.id;
  const {code , language} = req.body;

  if(!userId || !problemId || !code || !language)
    return res.status(400).send("Some required Fields are missing")
  
  const problem = await problem.findById(problemId)
  
  const submittedResult = await submission.create({
   userId,
   problemId,
   code,
   language,
   status:'Pending',
   totalTestCases:problem.hiddenTestCases.length
  })

  //ab judge0 ko code submit karwana hai

}catch(err){
  res.status(400).send({
    Error:err.message 
  })
}

}

export {submitCode} 