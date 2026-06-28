import express from "express";


import {
getAllStudents,
getStudentWithrollno,
AddnewStudent,
updateData,
deleteStudent,
 deleteallStudents,
}
from '../controller/controllers.js';

const router = express.Router();

router.get('/' , getAllStudents);

router.get('/:id' , getStudentWithrollno)

router.post('/' , AddnewStudent);

router.put("/:id" , updateData);

router.delete('/:id' , deleteStudent)

router.delete('/' , deleteallStudents)
export default router ;