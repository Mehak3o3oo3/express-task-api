const express = require("express");
const app = express();
require('dotenv').config();

const taskRouter = require("./router/task");

app.use(express.json());
app.use((req,res,next)=>{
    console.log(`[${req.method}] ${req.url}`);
    next();
})

app.use("/api/tasks", taskRouter);
app.use((req,res)=>{
    res.status(404).json({message:"Route not found"})
});

app.use((err,req,res,next)=>{
    console.log(err.stack);
    res.status(500).json({message:"Something went wrong!"});
});
const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
    console.log(`The port ${PORT} is running`);
});



