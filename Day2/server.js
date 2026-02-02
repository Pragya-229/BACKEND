const express = require("express");


const app = express()  // server create kr chuke hai

app.get("/", (req, res) => {
    res.send("Hello World")  // jab bhi koi "/" pe request karega to ye response bhejega
})

app.get("/about",function(req, res){
    res.send("About Page")
})

app.get("/home", (req, res) => {
    res.send("Home Page")
}) 
// server ko update krne ke liye bar bar server start krna padta hai
// isliye hum nodemon use karte hai jo server ko automatically restart kr deta hai jab bhi code me changes hote hai
// nodemon ko install krne ke liye npm i nodemon -D use karte hai
// package.json me "start": "nodemon server.js" add karte hai taaki hum npm start se server ko start kr ske
// insead of node server.js ---npx nodemon server.js 

//npm -- package manager 
// npx -- package excuter

app.listen(3000)  // server ko start krta hai 