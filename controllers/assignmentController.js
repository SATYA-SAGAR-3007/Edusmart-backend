const db=require("../database/db")
const { exec } = require("child_process");

exports.addAssignment=(req,res)=>{

const {student_id,topic,score,max_score,date}=req.body

const query=`
INSERT INTO assignments (student_id,topic,score,max_score,date)
VALUES (?,?,?,?,?)
`

db.run(query,[student_id,topic,score,max_score,date],function(err){

if(err){
return res.status(500).json({error:err.message})
}

res.json({
message:"Assignment added",
assignmentId:this.lastID
})

})

}
exports.getAssignments = (req, res) => {

  db.all("SELECT * FROM assignments", [], (err, rows) => {

    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(rows);

  });

};
exports.getInsights = (req, res) => {

  db.all("SELECT topic, score, max_score FROM assignments", [], (err, rows) => {

    if (err) {
      return res.status(500).json({ error: err.message });
    }

    const insights = rows.map((a) => {

      const percentage = (a.score / a.max_score) * 100;

      let level = "";

      if (percentage < 50) level = "Bad";
      else if (percentage < 75) level = "Average";
      else level = "Good";

      return {
        topic: a.topic,
        percentage,
        level
      };

    });

    const weakTopics = insights
      .filter(i => i.level === "Bad")
      .map(i => i.topic);

    res.json({
      insights,
      weakTopics
    });

  });

};

exports.getAssignmentsByStudent = (req, res) => {

  const studentId = req.params.id;

  db.all(
    "SELECT topic, score, max_score FROM assignments WHERE student_id=?",
    [studentId],
    (err, rows) => {

      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json(rows);

    }
  );

};
const path = require("path");

exports.predictScore = (req, res) => {

  let { attendance, assignmentScore } = req.body;

  if (!assignmentScore) {
    assignmentScore = 0;
  }

  const pythonPath = path.join(__dirname, "../../ml-engine/venv/bin/python");
  const scriptPath = path.join(__dirname, "../../ml-engine/predict.py");

  exec(
    `${pythonPath} ${scriptPath} ${attendance} ${assignmentScore}`,
    (error, stdout, stderr) => {

      if (error) {
        console.error("Python error:", error);
        console.error(stderr);
        return res.status(500).json({ error: "Prediction failed" });
      }

      res.json({
        predicted_score: stdout.trim()
      });

    }
  );
};

exports.getStudentInsights = (req,res)=>{

const id = req.params.id

db.all(
"SELECT topic,score FROM assignments WHERE student_id=?",
[id],
(err,rows)=>{

if(err){
return res.status(500).json({error:err.message})
}

const weakTopics = rows
.filter(r=>r.score < 50)
.map(r=>r.topic)

res.json({
weakTopics
})

})

}

