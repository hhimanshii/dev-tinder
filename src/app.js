const express = require('express')

const app = express()
app.use("/himanshi",(req,res)=>{
res.send("hiii from nd")
})
app.listen(3000,()=>{
    console.log("Server is runnning")
})