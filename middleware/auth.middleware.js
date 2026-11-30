const jwt=require('jsonwebtoken')
const AppError=require('../utils/appError')
const User = require('../model/User')
const asyncHandler = require('../utils/asyncHandler')



const protect=asyncHandler(async(req,res,next)=>{
  const token=req.cookies.token

  if(!token){
    return next(new AppError('Please login first', 401));
  }

  const decoded=jwt.verify(token,process.env.JWT_SECRET)
  const user=await User.findById(decoded.id)

  if (!user) {
  return next(new AppError('User no longer exists', 401));
  }

  req.user = user;

  next()
})


module.exports=protect