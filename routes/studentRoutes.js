const express = require("express")
const router = express.Router()
const { verifyToken } = require("../middleware/authMiddleware")

const studentController = require("../controllers/studentController")

router.post("/",verifyToken,studentController.addStudent)

router.get("/",verifyToken,studentController.getStudents)

router.get("/:id",verifyToken,studentController.getStudentById)

router.delete("/:id",verifyToken,studentController.deleteStudent)

router.get("/my-students", verifyToken, studentController.getStudentsByTeacher)

module.exports = router