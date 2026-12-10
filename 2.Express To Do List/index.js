// This Is A Simple Express.js Application That Serves A To-Do List.
const express = require('express');

//Create An Instance of An Express Application
const app = express();

//Define The Port On Which The Server Will Listen
const port = 8081;

//Middleware To Parse JSON Bodies
//This Allows Us To Handle JSON Data Sent In Requests
app.use(express.json());

//Sample To-Do List
const toDoList = ["Ujjawal Biley","Software Developer","Indore"];

//Define Routes For The Application
//The Root Route Serves A Simple Message
//http://localhost:8081
app.get('/', (req,res)=>{
    res.status(200).send('Home Page ||');
});

//Route To Get The To-Do List
//This Route Responds With The Current To-Do List
//http://localhost:8081/todos
app.get('/todos', (req,res)=> {
    res.status(200).send(toDoList);
});

//Route To Add A New Item To The To-Do List
//It Expects A JSON Body With An "Item" Field
//http://localhost:8081/todos
app.post('/todos', (req,res)=> {
    let newTodo = req.body.item;
    toDoList.push(newTodo)

    res.status(201).send({
        message: "Task Added Succesfully !!"
    })
});

//Route To Delete An Item From The To-Do List
//Its Expects A JSON Body With An "Item" Field
//http://localhost:8081/todos
app.delete('/todos', (req,res) => {
    const itemToDelete = req.body.item;

    toDoList.find((elem, index) => {
        if(itemToDelete === elem) {
            toDoList.splice(index,1)
        }
    })
    res.status(204).send({
        message: `Deleted item ${req.body.item}`
    })
});

app.listen(port, ()=>{
    console.log(`Example App Listening At http://localhost:${port}`);
});