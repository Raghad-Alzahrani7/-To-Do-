const Task = require("../models/tasks");

module.exports = {
    index: async (req, res) => {
        try {
            const tasks = await Task.find({});
            
            res.render("todo.ejs", { todotasks: tasks });
        } catch (error) {
            console.log(`there was an error: ${error}`);
            res.status(500).send("Server Error");
        }
    },
    create: (req, res) => {
        const firstTask = new Task({ title: req.body.title });
        firstTask.save().then(() => res.redirect("/"))
    },
    edit: async (req,res)=>{
        try {
            const id = req.params.id;
            const tasks = await Task.find({});
            res.render("todoEdit.ejs", { todotasks: tasks, idTask: id });
        } catch (err) {
            console.log(err);
            res.status(500).send("Error fetching tasks");
        }
    },
    update: async (req, res) => {
        try {
            const id = req.params.id;
            await Task.findByIdAndUpdate(id, { title: req.body.title });
            res.redirect("/");
        } catch (err) {
            res.status(500).send(err);
        }
    },
    delete: async (req, res) => {
      try {
        const result = await Task.deleteOne({ _id: req.params.id });
    
        if (result.deletedCount === 0) {
          // ما لقى التاسك
          return res.status(404).send("Task not found");
        }
    
        res.redirect("/"); // رجع للصفحة الرئيسية بعد الحذف
      } catch (error) {
        console.error("There was an error deleting task:", error);
        res.status(500).send("Internal Server Error");
      }
    }
}