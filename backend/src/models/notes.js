import mongoose, { Schema } from "mongoose";

const notesSchema = new Schema({

  title:{
    type:String,
    required:true,
    trim:true
  },

  description:{
    type:String,
    trim:true
  },

  content:{
     type:String, 
     required:true
  },


  createdBy:{
    type:Schema.Types.ObjectId,
    ref:"User",
    required:true
  },

  progress:{
    type:Number,
    default:0,
    min:0,
    max:100
  },

  tags:{
    type:[String],
    enum:[
      "array","binary-search","recursion","dp",
      "graph","tree","stack","queue","bit","linked-list"
    ]
  },

  isPublished:{
    type:Boolean,
    default:false
  },

},{timestamps:true});


notesSchema.index({ title: "text", description: "text" });
notesSchema.index({ tags: 1 });

const notes = mongoose.model("Notes", notesSchema);

export { notes };