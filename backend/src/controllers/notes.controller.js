import { notes } from "../models/notes.js"


const createNotes = async (req,res)=>{
  try{
    const body = req.body
    const reqField = ['title','description','content','tags']
    const isAllowed = reqField.every(k=> k in body)
    if(!isAllowed){
      return res.status(500).send({
        message:"required field are missing"
      })
    }

    const data = {
      title:body.title,
      description:body.description,
      content:body.content,
      tags:body.tags,
      createdBy:req.result._id
    }
    
    const result = await notes.create(data)

    return res.status(201).send({
      message:"Notes is created",
      result
    })



  }catch(err){
    console.log(err);
    res.status(500).send({
      Error:err.message
    })
    
  }
}

const getNotes = async (req,res)=>{
  try{
    const result = await notes.find({})
    if(!result){
      return res.status().send("oops! there is no notes")
    }
   
    return res.status(200).json({
      data:result,
      message:"getting all notes successfully"
    })


  }catch(err){
    res.status(500).send({
      message:"something went wrong while getting notes",
      Error:err.message
    })
  }
}

const getOneNote = async (req,res)=>{
  try{
    const {id} = req.params

    const result = await notes.findById(id)

    return res.status(200).json({
      data:result
    })

  }catch(err){
    res.status(500).send({
      Error:err.message
    })
  }
}

const deleteById = async (req,res)=>{
  try{
     const {id} = req.params
     const result = notes.findByIdAndDelete(id)

     return res.status(200).send({
      data:result,
      message:"notes is deleted"
     })

  }catch(err){
    res.status(500).send({
      Error:err.message,
      message:"something went wrong while deleting the notes"
    })
  }
}

export {createNotes , getNotes , getOneNote , deleteById} 