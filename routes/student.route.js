  const express = require('express');
  const Student = require('../model/Student.js')
  const AppError= require('../utils/appError.js');
  const asyncHandler = require('../utils/asyncHandler.js');
  

  const router = express.Router();


  router.get('/', asyncHandler(async (req, res) => {

      const students = await Student.find();

      res.status(200).json({
        message: 'Students fetched successfully',
        students
      });
    


  }))


  router.post('/create', asyncHandler(async (req, res) => {

    
      const student = await Student.create(req.body);

      res.status(201).json({
        message: 'Student created successfully',
        student
      });
    
  }))


  router.patch('/update/:id', asyncHandler(async (req, res,next) => {
     console.log('PATCH route reached');
    
      const student = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );

      if (!student) {
        return next(new AppError('Student not found' , 404))
      }

      res.status(200).json({
        message: 'Student update successfully',
        student
      })

   
  }))

  router.delete('/delete/:id', asyncHandler(async (req, res,next) => {

    
      const student = await Student.findByIdAndDelete(req.params.id);

      if (!student) {
        return next(new AppError('Student not found', 404));
      }

      res.status(200).json({
        message: 'Student deleted successfully'
      });
    
  }))


  module.exports = router