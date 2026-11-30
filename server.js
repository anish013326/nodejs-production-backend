require('dotenv').config();
const express= require('express')
const connectDb=require('./config/db')
const errorMiddleware = require('./middleware/error.middleware');
const studentRoutes = require('./routes/student.route');
const authRoutes = require('./routes/auth.route');
const cookieParser=require('cookie-parser')
const adminRoutes=require('./routes/admin.route')

const app= express()

connectDb()
app.use(express.json())
app.use(cookieParser())


//student routes
app.use('/api/students', studentRoutes)





// user routes
app.use('/api/auth', authRoutes)



// admin routes
app.use('/api/admin' ,adminRoutes)


// centralized error handling
app.use(errorMiddleware);

app.listen(process.env.PORT,()=>{
  console.log(`Server running on port ${3000}`);
})
