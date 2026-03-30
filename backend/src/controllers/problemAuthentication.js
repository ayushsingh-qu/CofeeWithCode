import { getId } from "../utils/languageId.js"
import { submitCode, submitToken } from "../utils/submit.js";
import { problem } from "../models/problem.js";
import { submission } from "../models/submission.js";

const createProblem = async (req, res) => {
  try {
    //api lene ke baad ye code active karna abhi kuchh bhi store ho jayega db me


    //  const {solution , visibleTestCases} = req.body

    //  for(const {language , fullCode} of solution){
    //  //source_code
    //  //language_id
    //  //stdin
    //  //expected_output
    //  const langId = getId(language);
    //  const submission = visibleTestCases.map((testcase)=>({
    //   source_code:fullCode,
    //   language_id: langId,
    //   stdin:testcase.input,
    //   expected_output:testcase.output
    //  }))

    //  const submitResult = await submitCode(submission);

    //  const resultToken = submitResult.map((value)=>value.token)   //judge0 hame responce me tokens deta hai hamne uska ek array bna liya hai

    //  const testResult = await submitToken(resultToken)

    //  for(const test of testResult){
    //   if(test.status_id !=3){
    //     return res.status(400).send("Wrong Answer")
    //   }

    //  }
    //  }  

    //now we can store it in our database

    const userProblem = await problem.create({
      ...req.body,
      problemCreator: req.result._id
    })

    res.status(201).send("problem Saved Succefully")



  } catch (err) {
    res.status(400).send({
      Error: err.message
    })
  }
}

const updateProblem = async (req, res) => {

}

const deleteProblem = async (req, res) => {

  const { id } = req.params

  try {
    if (!id)
      return res.status(400).send("id is not present")

    const deleted = await problem.findByIdAndDelete(id)

    if (!deleted)
      return res.status(404).send("problem is not avaialable ")

    res.status(200).send("Problem is deleted succefully")


  } catch (err) {
    res.status(500).send({
      Error: err.message
    })
  }
}



const getAllProblem = async (req, res) => {

  try {
    const allProblem = await problem.find({}).select('_id title difficulty tags')

    if (!allProblem)
      return res.status(404).send("problem is not avaialable ")

    res.status(200).send(allProblem)

  } catch (err) {
    res.status(500).send({
      Error: err.message
    })
  }
}


const getProblem = async (req, res) => {

  const { id } = req.params

  try {
    if (!id)
      return res.status(400).send("id is not present")

    const getedProblem = await problem.findById(id).select('title description tags difficulty visibleTestCases startCode') //sirf yahi field hamare getProblem me aata hai

    if (!getedProblem.length == 0)
      return res.status(404).send("problem is not avaialable ")

    res.status(200).send(getedProblem)


  } catch (err) {
    res.status(500).send({
      Error: err.message
    })
  }
}


const getSolvedProblem = async (req, res) => {


  try {



  } catch (err) {
    res.status(500).send({
      Error: err.message
    })
  }
}

const allSubmission = async (req, res) => {
  try {
    const userId = req.result._id
    const problemId = req.params.pid
    const result = await submission.find({ userId, problemId })
    if (result.length == 0)
      res.status(200).send("no submission present for this question")

    res.status(200).send(result)

  } catch (err) {
    res.status(500).send({
      Error: err.message
    })
  }
}

export { createProblem, deleteProblem, updateProblem, getAllProblem, getProblem, getSolvedProblem, allSubmission }