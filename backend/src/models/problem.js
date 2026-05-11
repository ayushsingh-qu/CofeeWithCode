import mongoose from "mongoose";
import { Schema } from "mongoose";
import { user } from "./user.js";

const problemSchema = new Schema({
  title:{
    type:String,
    required:true
  },


  description:{
    type:String,
    required:true
  },


  difficulty:{
    type:String,
    required:true,
    enum:['easy','medium','hard'],
    lowerCase:true
  },
  

  tags:{
    type:[String],
    required:true,
    enum:['array','linkedList','dp','graph','pointer',]
  },


  visibleTestCases:[{
    input:{
      type:String,
      required:true
    },
    output:{
      type:String,
      required:true
    },
    explaination:{
      type:String,
      required:true
    }
  }],


hiddenTestCases:[{
    input:{
      type:String,
      required:true
    },
    output:{
      type:String,
      required:true
    }
  }],

  startCode:[{
    language:{
      type:String,
      required:true
    },
    initialCode:{
      type:String,
      required:true
    }
  }],

  solution:[{
    language:{
      type:String,
      required:true
    },
    fullCode:{
      type:String,
      required:true
    }
  }],

  problemCreator:{
    type:Schema.Types.ObjectId,    //admin ka id jo problem create karega
    ref:'user',   //object id ke liye reference
    required:true
  }

},{timestamps:true})

const problem = mongoose.model('problem',problemSchema)

export {problem}