const express = require("express");
const mongoose=require("mongoose");
const User = require("./src/model/user");

const app=express();

app.use(express.json())

app.get("/",(req,res)=>{
    res.send("created succesfully")
});
                                   
app.post("/user",async(req,res)=>{
    const data=req.body;
    const user=await User.create(data);
    res.json(user);
});

app.put("/user/put",async(req,res)=>{
    res.json("put is successfully")
});
app.listen(5000,()=>{
    mongoose.connect("mongodb://localhost:27017/manu").then(console.log("MongoDB Connected")).catch(err=>console.log(err));
    console.log("Server Started at 5000");
});