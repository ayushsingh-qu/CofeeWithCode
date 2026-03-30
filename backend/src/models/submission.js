import mongoose from "mongoose";
import { Schema } from "mongoose";
import { user } from "./user.js";
import { problem } from "./problem.js";

const submissionSchema = new Schema({
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'user',
      required: true,
      index: true
    },

    problemId: {
      type: Schema.Types.ObjectId,
      ref: 'problem',
      required: true,
      index: true
    },

    language: {
      type: String,
      required: true,
      enum: ["cpp", "python", "java", "javascript"]
    },

    code: {
      type: String,
      required: true
    },

    status: {
      type: String,
      enum: [
        "accepted",
        "Wrong Answer",
        "Time Limit Exceeded",
        "Runtime Error",
        "Compilation Error",
        "pending"
      ],
      default: "pending",
      index: true
    },

    testCasesPassed:{
      type:Number,
      default:0
    },

    totalTestCases:{
      type:Number,
      default:0
    },

    testCaseResults: [
      {
        input: String,
        expectedOutput: String,
        userOutput: String,
        passed: Boolean
      }
    ],

    executionTime: {
      type: Number // in ms
    },

    memoryUsed: {
      type: Number // in KB
    },

    score: {
      type: Number,
      default: 0
    }

},{timestamps:true})

submissionSchema.index({userId:1 , problemId:1}) //userId aur ProblemId ko mix kar ke ek compound index create kar diya

const submission = mongoose.model('submission',submissionSchema)
export {submission}