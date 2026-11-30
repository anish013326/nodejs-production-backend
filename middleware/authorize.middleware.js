const AppError = require("../utils/appError");




const authorize= (...allowedRoles)=>{
  return (req,res,next)=>{
    const user=req.user.role;

    if(!allowedRoles.includes(user)){
      return next(new AppError('You are not allowed to access this resource', 403))
    }

    next()

  }
}

module.exports=authorize