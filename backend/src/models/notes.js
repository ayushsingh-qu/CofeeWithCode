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

  video:[{
    url:{
      type:String, // Cloudinary video URL
      required:true
    },

    public_id:{
      type:String,
      required:true
    },

    thumbnail:{
      url:{
      type:String, 
      required:true
    },

    public_id:{
      type:String 
    }
  },

   duration:{
     type:Number // seconds
  }
}],


  difficulty:{
    type:String,
    enum:["easy","medium","hard"],
    default:"easy"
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

const Notes = mongoose.model("Notes", notesSchema);

export { Notes };