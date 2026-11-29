const mongoose=require('mongoose');


const studentSchema= new mongoose.Schema({
  name:{
    type:String,
    required:true,
    minlength:3
  },

  email:{
    type:String,
    required:true,
    unique:true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    lowercase:true,
    trim:true,
  },

  age:{
    type:Number,
    min:18,
    required:true,
  },
  


  course:{
    type:String,
    default:'Computer Science',
    required:true
  },

 
})


const Student=mongoose.model('Student', studentSchema)

module.exports=Student