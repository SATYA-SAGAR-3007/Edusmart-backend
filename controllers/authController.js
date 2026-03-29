const db = require("../database/db")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const SECRET = "edusmart_secret_key"

//////////////////////////////////////////////////
// ✅ TEACHER SIGNUP
//////////////////////////////////////////////////

exports.teacherSignup = async (req,res)=>{

  const { name, email, username, password } = req.body

  if(!name || !email || !username || !password){
    return res.status(400).json({ message: "All fields required" })
  }

  try {

    // check duplicate
    db.get(
      "SELECT * FROM teachers WHERE email=? OR username=?",
      [email, username],
      async (err,row)=>{

        if(err){
          return res.status(500).json({ error: err.message })
        }

        if(row){
          return res.status(400).json({ message: "Teacher already exists" })
        }

        // hash password
        const hashedPassword = await bcrypt.hash(password,10)

        db.run(
          `INSERT INTO teachers (name,email,username,password)
           VALUES (?,?,?,?)`,
          [name,email,username,hashedPassword],
          function(err){

            if(err){
              return res.status(500).json({ error: err.message })
            }

            res.json({
              message: "Teacher registered successfully",
              teacherId: this.lastID
            })

          }
        )

      }
    )

  } catch(err){
    res.status(500).json({ error: err.message })
  }

}

//////////////////////////////////////////////////
// ✅ TEACHER LOGIN
//////////////////////////////////////////////////

exports.teacherLogin = (req,res)=>{

  const { username, password } = req.body

  if(!username || !password){
    return res.status(400).json({ message: "All fields required" })
  }

  db.get(
    "SELECT * FROM teachers WHERE username=?",
    [username],
    async (err,row)=>{

      if(err){
        return res.status(500).json({ error: err.message })
      }

      if(!row){
        return res.status(401).json({ message: "Invalid login" })
      }

      const match = await bcrypt.compare(password,row.password)

      if(!match){
        return res.status(401).json({ message: "Invalid login" })
      }

      // ✅ generate JWT token
      const token = jwt.sign(
        { id: row.id, role: "teacher" },
        SECRET,
        { expiresIn: "1d" }
      )

      // remove password
      const { password: hashedPassword, ...teacherData } = row

      res.json({
        message: "Login successful",
        token: token,
        teacher: teacherData
      })

    }
  )

}

//////////////////////////////////////////////////
// ✅ STUDENT SIGNUP
//////////////////////////////////////////////////

exports.studentSignup = async (req,res)=>{

  const { name, email, password, department, year } = req.body

  if(!name || !email || !password || !department || !year){
    return res.status(400).json({ message: "All fields required" })
  }

  try {

    db.get(
      "SELECT * FROM students WHERE email=?",
      [email],
      async (err,row)=>{

        if(err){
          return res.status(500).json({ error: err.message })
        }

        if(row){
          return res.status(400).json({ message: "Student already exists" })
        }

        const hashedPassword = await bcrypt.hash(password,10)

        db.run(
          `INSERT INTO students (name,email,password,department,year)
           VALUES (?,?,?,?,?)`,
          [name,email,hashedPassword,department,year],
          function(err){

            if(err){
              return res.status(500).json({ error: err.message })
            }

            res.json({
              message: "Student registered successfully",
              studentId: this.lastID
            })

          }
        )

      }
    )

  } catch(err){
    res.status(500).json({ error: err.message })
  }

}

//////////////////////////////////////////////////
// ✅ STUDENT LOGIN
//////////////////////////////////////////////////

exports.studentLogin = (req,res)=>{

  const { email, password } = req.body

  if(!email || !password){
    return res.status(400).json({ message: "All fields required" })
  }

  db.get(
    "SELECT * FROM students WHERE email=?",
    [email],
    async (err,row)=>{

      if(err){
        return res.status(500).json({ error: err.message })
      }

      if(!row){
        return res.status(401).json({ message: "Invalid login" })
      }

      const match = await bcrypt.compare(password,row.password)

      if(!match){
        return res.status(401).json({ message: "Invalid login" })
      }

      // ✅ generate JWT token
      const token = jwt.sign(
        { id: row.id, role: "student" },
        SECRET,
        { expiresIn: "1d" }
      )

      const { password: hashedPassword, ...studentData } = row

      res.json({
        message: "Login successful",
        token: token,
        student: studentData
      })

    }
  )

}