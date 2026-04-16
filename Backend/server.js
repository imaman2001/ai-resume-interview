require('dotenv').config();

const app = require('./app');
const connectToDB = require('./src/config/database');
// const testgenai = require("./src/services/ai.service")
// const {resume, selfDescription, jobDescription} = require("./src/services/temp")
// const generateInterviewReport = require("./src/services/ai.service")


connectToDB()
// testgenai()
// generateInterviewReport({resume, selfDescription, jobDescription})


app.listen(3000, ()=> {
    console.log("Server is running on port 3000");
})