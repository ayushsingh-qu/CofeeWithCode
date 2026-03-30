import validator from 'validator'
import { user } from '../models/user.js'
import bcrypt from 'bcrypt'

const valid = (data)=>{
  const reqField = ['emailId','password','firstName','role']
  const isAllowed = reqField.every(k=> k in data)

  if(!isAllowed)
    throw new Error("Required Fields Are Missing")
 
  if(!validator.isEmail(data.emailId))
    throw new Error("Please Enter A valid Email Id")
  
  if(!validator.isStrongPassword(data.password))
    throw new Error("Your Password must conatin A capital letter ,A special charecter and a number")

  // if(!(Number(data?.age)<90 && Number(data?.age)>10))
  //   throw new Error("your age must be between 10 and 90")

  if(!(data.firstName.length>=2 && data.firstName.length<=20))
      throw new Error("First Name should be atleast 3 letters and atmost 20 ")
  
}

const logValid = async (data)=>{
  const {password,emailId} = data
  const reqField = ['emailId','password']
  const isAllowed = reqField.every(k=> k in data)

  if(!isAllowed)
    throw new Error("Required Fields Are Missing")

  const users = await user.findOne({emailId});
  if(!users)
    throw new Error("Invalid Email or Password")

 if(!(users.emailId===emailId))
   throw new Error("Invalid Email or Password")

 const isPassCorect = await bcrypt.compare(password,users.password)
 if(!isPassCorect)
   throw new Error("Invalid Email or Password")

}
 

export {valid , logValid}