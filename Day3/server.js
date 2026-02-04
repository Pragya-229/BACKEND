const express = require('express');

const app = express();

// app.get("/",(req , res) => {
//     res.send("Hello World")
// })

// app.get("/about",(req , res) => {
//     res.send("About Page")
// })

const notes = []

app.use(express.json()) // middleware to parse JSON data from request body

//app.use(express.json())  agr ye nhi likhenge to req server body ke data ko padh nahi payega aur undefined aayega
app.post("/notes",(req,res) =>{

    console.log(req.body);
    notes.push(req.body) // push the data from request body to notes array
    res.send("Notes Created")
})

// server pe kitne notes create ho chuke hai dekhna hai to get request bhejenge
app.get("/notes",(req,res) =>{
    res.send(notes) // send the notes array as JSON response
})
app.listen(3000 , () => {
    console.log("Server is running on port 3000");
})


// req -- request -- client side se kuch v data aa rha hai aur agr usko acces krna hai to req object ka use krte hai
// res -- response -- server side se client ko kuch v data bhejna ho to res object ka use krte hai

// API -- Application Programming Interface
// API is a set of rules and protocols that enables different programs
// to communicate and exchange data with each other.

// we use REST API -- Representational State Transfer API
// REST API is an architectural style for designing networked applications.
// It relies on a stateless, client-server, cacheable communications protocol -- HTTP

// HTTP && HTTPS ARE REST PROTOCOLS

// HTTP Methods -- GET, POST, PUT, DELETE, PATCH    
// GET -- to fetch data from the server
// POST -- to send data to the server[create new data on server]
// PUT -- to update data on the server
// DELETE -- to delete data from the server
// PATCH -- to partially update data on the server