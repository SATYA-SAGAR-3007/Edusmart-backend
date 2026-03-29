const db = require("../database/db");

exports.addStudent = (req, res) => {

  const { name, email, department, year } = req.body;

  const query = `
  INSERT INTO students (name,email,department,year)
  VALUES (?,?,?,?)
  `;

  db.run(query,[name,email,department,year],function(err){

    if(err){
      return res.status(500).json({error:err.message})
    }

    res.json({
      message:"Student added successfully",
      studentId:this.lastID
    })

  })

};


exports.getStudents = (req,res)=>{

  db.all("SELECT * FROM students",[],(err,rows)=>{

    if(err){
      return res.status(500).json({error:err.message})
    }

    res.json(rows)

  })

};


exports.getStudentById = (req,res)=>{

  const id = req.params.id

  db.get("SELECT * FROM students WHERE id=?",[id],(err,row)=>{

    if(err){
      return res.status(500).json({error:err.message})
    }

    res.json(row)

  })

};


exports.deleteStudent = (req,res)=>{

  const id = req.params.id

  db.run("DELETE FROM students WHERE id=?",[id],function(err){

    if(err){
      return res.status(500).json({error:err.message})
    }

    res.json({
      message:"Student deleted"
    })

  })

};

exports.getStudentsByTeacher = (req,res)=>{

const teacherId = req.user.id  // from JWT

db.all(
"SELECT * FROM students WHERE teacher_id=?",
[teacherId],
(err,rows)=>{

if(err){
return res.status(500).json({error:err.message})
}

res.json(rows)

})

}