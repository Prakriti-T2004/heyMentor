const express = require("express");
const app = express();
const mongoose = require("mongoose");

//api creation
app.get("/", (req, res) =>{
    res.send("Hi I am root");
})

app.listen(8080, ()=>{
    console.log("server is listening to the port 8080")
})