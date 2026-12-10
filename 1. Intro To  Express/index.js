//Importing Express Module
const express = require('express');

//Creating An Express Application
const app = express();

//Middleware To Parse JSON Bodies
app.use(express.json());

//Port Number
const port = 8081;

//A Simple Get Route
app.get('/',(req,res)=>{
    res.status(200).send('Hello World!');
})

//Listener Method
app.listen(port, ()=>{
    console.log(`Server Is Running on http://localhost:${port}`);
})