const express = require("express");

const router = express.Router();

const validatetask= require("../middleware/validatetask");
const validateTaskUpdate = require("../middleware/validatetaskUpdate");

const tasksArr = [
    {
        id: 1,
        title: "Learn Express",
        completed: false
    },
    {
        id: 2,
        title: "Learn Nodejs",
        completed: true
    },
    {
        id: 3,
        title: "Learn Database",
        completed: false
    }
];

router.get("/", async(req, res,next) => {
    try{
    const search=req.query.search;
    if(search){
        const filterTask=tasksArr.filter((task)=>
        task.title.toLowerCase().includes(search.toLowerCase()));
        return res.json(filterTask);
    }
    res.json(tasksArr);
}
catch(err){
    next(err)
}
});

router.get('/:id',async(req,res,next)=>{
    try{
    const id=parseInt(req.params.id);
    

    const task=tasksArr.find((item)=>item.id===id);
    if(!task){
       return res.status(404).json({message:`The Id number ${id} is not found`})
    }
    res.json(task);
    }
    catch(err){
        next(err);
    }
});

router.post('/', validatetask,async(req,res,next)=>{
    try{
    const newId= tasksArr.length > 0
    ? Math.max(...tasksArr.map(n=> n.id))+ 1
    :1;
    const newTask={
        id:newId,
        title:req.body.title,
        completed:req.body.completed
    };
    tasksArr.push(newTask);
    res.status(201).json(newTask)
    }
    catch(err){
        next(err);
    }
});

router.put('/:id', validateTaskUpdate, async(req, res,next) => {
    try{
    const id = parseInt(req.params.id);

    const task = tasksArr.find((item) => item.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    const { title, completed } = req.body;

    if (title !== undefined) task.title = title;
    if (completed !== undefined) task.completed = completed;

    res.json(task);
    }
    catch(err){
        next(err);
    }
});

router.delete('/:id',async(req,res,next)=>{
    try{
    const id=parseInt(req.params.id);
    const taskIndex=tasksArr.findIndex((item)=>item.id===id);
    if(taskIndex === -1){
        return res.status(404).json({message:"Task not found"});
    }
    tasksArr.splice(taskIndex,1);
    res.json({message:"Task are deleted"})
    }
    catch(err){
        next(err);
    }

})

module.exports = router;