const db = require("../database/db");

exports.getStats = (req, res) => {

  const stats = {};

  db.get("SELECT COUNT(*) as total FROM students", (err, row) => {
    stats.totalStudents = row.total;

    db.get("SELECT COUNT(*) as total FROM assignments", (err, row) => {
      stats.totalAssignments = row.total;

      db.get("SELECT COUNT(*) as total FROM attendance", (err, row) => {
        stats.totalAttendance = row.total;

        res.json(stats);
      });

    });

  });

};