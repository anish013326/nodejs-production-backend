const express = require('express');
const router=express.Router()
const protect=require('../middleware/auth.middleware')
const authorize=require('../middleware/authorize.middleware')




router.get('/users', protect, authorize('admin'), (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Admin access granted'
  });
});


module.exports=router;