require('dotenv').config();
const express= require('express')
const connectDb=require('./config/db')
const errorMiddleware = require('./middleware/error.middleware');
const studentRoutes = require('./routes/student.route');
const authRoutes = require('./routes/auth.route');

const app= express()

connectDb()
app.use(express.json())


//student routes
app.use('/api/students', studentRoutes)





// user routes
app.use('/api/auth', authRoutes)




// centralized error handling
app.use(errorMiddleware);

app.listen(process.env.PORT,()=>{
  console.log(`Server running on port ${3000}`);
})
