// server create krna
// server ko config krn mtlb port set krna jaha se server chalega


const express = require('express');

const app = express();  // server create ho jata hai

app.use(express.json()); // ye middleware hai jo json data ko read krta hai 

const notes =[
    // {
    //     title :"test title 1",
    //     discription:"test description 1"
    // }
]

// GET /NOTES/
app.get('/',(req,res)=>{
    res.send("hello world");
} )

//POST /NOTES/
app.post("/notes",(req,res)=>{
    console.log(req.body);
    notes.push(req.body); // jo bhi data aayega usko notes array m push kr dega

    console.log(notes);
    res.send("notes created");
})

//GET /NOTES/
app.get("/notes",(req,res)=>{
    res.send(notes); // ye notes array ko client ko bhej dega
})

//DELETE /NOTES/
//params -> parameters


// delete krne ke liye id chahiye hume
// delete /notes/3


app.delete("/notes/:index", (req,res)=>{
    delete notes[req.params.index]; // jo index milega usko delete kr dega
    res.send("note deleted");   
})

// big data ke liye req.body use krte hai
// chote data ke liye req.params use krte hai

//  PATCH /NOTES/INDEX
//req.body = {discription:"sample modified description"}

app.patch("/notes/:index",(req,res)=>{
    notes[req.params.index].discription = req.body.discription;
    res.send("note updated successfully");
})

module.exports = app;

