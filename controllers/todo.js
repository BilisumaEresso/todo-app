const Todo = require("../models/Todo");
const homeController = async (req, res, next) => {
  try {
    const todos = await Todo.find({}).sort({ createdAt: -1 });
    res.render("pages/home", { title: "Todo list", todos });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const addTodoFormController=(req, res, next) => {
  try {
    res.render("pages/newTodo", { title: "Add Todo" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
const updateTodoFormController=async (req, res, next) => {
  try {
    const {id}=req.query
    const todo=await Todo.findById(id)
    res.render("pages/updateTodo", { title: "Update Todo", todo });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
const deletePageController= (req, res, next) => {
  try {
    const { id } = req.query;
    res.render("pages/deleteTodo", { title: "Delete Todo",id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
const addTodoController=async (req, res, next) => {
  try {
    const { title, desc } = req.body;
    if (!title) {
      res.status(400).json({ message: "Title required" });
    }
    const newTodo = new Todo({ title, desc });
    await newTodo.save();
    res.redirect("/");
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const updateTodoController=async(req,res,next)=>{
    try{
        const {id}=req.params
        const {title,desc}=req.body
        const todo=await Todo.findById(id)
        if(!todo){
          return  res.status(400).json({message:"Not found!"})
        }
        todo.title=title
        todo.desc=desc
        await todo.save()
        res.redirect("/")
    }catch(error){
        res.status(500).json({message:error.message})
    }
}
const deleteTodoController=async(req,res,nex)=>{
    try{
    const {id,confirm}=req.query
    
   
    if(confirm==="yes"){
        await Todo.findByIdAndDelete(id)
        res.redirect("/");
    }else{
        res.redirect("/")
    }
    }catch(error){
        res.status(500).json({message:error.message})
    }
}
module.exports = {
  homeController,
  addTodoFormController,
  updateTodoFormController,
  deletePageController,
  addTodoController,
  updateTodoController,
  deleteTodoController,
};