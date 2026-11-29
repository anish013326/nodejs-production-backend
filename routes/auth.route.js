const express=require('express')
const router=express.Router()
const User=require('../model/User')
const {hashPassword,comparePassword}=require('../utils/password')
const asyncHandler = require('../utils/asyncHandler')
const { default: mongoose } = require('mongoose')
const AppError=require('../utils/appError.js')



router.post('/register',asyncHandler(async(req,res,next)=>{
  const {name,email,password}= req.body

  if (!name || !email || !password) {
  return next(new AppError('Please provide name, email and password', 400));
  }

  
  const hashedPassword = await hashPassword(password);




 const user=await User.create({
  name,
  email,
  password:hashedPassword,

 })

 res.status(201).json({
  success:true,
  message:'User register successfully',
  user:{
    id:user._id,
    name:user.name,
    email:user.email,
    role:user.role
  }
 })

}))




router.post('/login' ,asyncHandler(async(req,res,next)=>{
  const {email,password}= req.body
  const user=await User.findOne({email}).select('+password')


  if(!user) {
  return next(new AppError('Invalid email or password', 401));
}

  const isMatch=await comparePassword(password,user.password)

  if (!isMatch) {
  return next(new AppError('Invalid email or password', 401));
}
  res.status(200).json({
  success: true,
  message: 'Login successful'
});

}))






module.exports = router;