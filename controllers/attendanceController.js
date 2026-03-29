const db = require("../database/db")

exports.addAttendance = (req,res)=>{

const {student_id,date,status}=req.body

const query=`
INSERT INTO attendance (student_id,date,status)
VALUES (?,?,?)
`

db.run(query,[student_id,date,status],function(err){

if(err){
return res.status(500).json({error:err.message})
}

res.json({
message:"Attendance added",
attendanceId:this.lastID
})

})

}

exports.getAttendanceRisk = (req,res)=>{

db.all("SELECT student_id, COUNT(*) as total, SUM(status='present') as present FROM attendance GROUP BY student_id",
[],(err,rows)=>{

if(err){
return res.status(500).json({error:err.message})
}

const result = rows.map(r=>{

const percentage = (r.present / r.total) * 100

let risk = ""

if(percentage < 65) risk = "High Risk"
else if(percentage < 75) risk = "Warning"
else risk = "Safe"

return {
student_id:r.student_id,
attendance:percentage,
risk
}

})

res.json(result)

})

}
exports.getRiskStudents = (req, res) => {

  db.all(
    "SELECT student_id, COUNT(*) as total, SUM(status='present') as present FROM attendance GROUP BY student_id",
    [],
    (err, rows) => {

      if (err) {
        return res.status(500).json({ error: err.message });
      }

      const result = rows.map(r => {

        const percentage = (r.present / r.total) * 100;

        let risk = "";

        if (percentage < 65) risk = "High Risk";
        else if (percentage < 75) risk = "Warning";
        else risk = "Safe";

        return {
          student_id: r.student_id,
          attendance: percentage,
          risk
        };

      });

      res.json(result);

    }
  );

};
exports.getStudentAttendance = (req,res)=>{

const id = req.params.id

db.all(
"SELECT status FROM attendance WHERE student_id=?",
[id],
(err,rows)=>{

if(err){
return res.status(500).json({error:err.message})
}

const total = rows.length

const present = rows.filter(r=>r.status==="present").length

const percentage = total === 0 ? 0 : (present/total)*100

res.json({
attendance: Math.round(percentage)
})

})

}