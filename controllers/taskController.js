const db=require("../database/db")

exports.addTask=(req,res)=>{

const {title,description,deadline,student_id,status}=req.body

const query=`
INSERT INTO tasks (title,description,deadline,student_id,status)
VALUES (?,?,?,?,?)
`

db.run(query,[title,description,deadline,student_id,status],function(err){

if(err){
return res.status(500).json({error:err.message})
}

res.json({
message:"Task created",
taskId:this.lastID
})

})

}
exports.getTasks = (req,res)=>{

  db.all("SELECT * FROM tasks",[],(err,rows)=>{

    if(err){
      return res.status(500).json({error:err.message})
    }

    res.json(rows)

  })

}

exports.getStudentTasks = (req,res)=>{

const id = req.params.id

db.all(
"SELECT * FROM tasks WHERE student_id=?",
[id],
(err,rows)=>{

if(err) return res.status(500).json({error:err.message})

res.json(rows)

})

}