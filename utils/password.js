const bcrypt=require('bcrypt')

// create hash
const hashPassword= async (password)=>{
  const salt=await bcrypt.genSalt(12)
  const hashedPassword=await bcrypt.hash(password,salt)

  return hashedPassword
};

// verify password
const comparePassword= async(password,hashPassword)=>{
  return await bcrypt.compare(password,hashPassword)

};


module.exports={hashPassword,comparePassword};