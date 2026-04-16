const express = require('express');

/*read data that comes from requests in JSON format */
const app = express();
app.use(express.json());


/*import cookie parser and also use it in entire app */ 
const cookieParser = require('cookie-parser')
app.use(cookieParser())


const cors = require("cors");
app.use(cors({
    origin:"http://localhost:5173",
    credentials: true
}))


/* use the authRouter for all routes starting with /api/auth */
const authRouter = require('./src/routes/auth.routes');
app.use('/api/auth', authRouter);


const interviewRouter = require('./src/routes/interview.routes')
app.use("/api/interview", interviewRouter)



module.exports = app;