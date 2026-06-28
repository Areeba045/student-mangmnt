// getAllStudents,
// getStudentWithrollno,
// AddnewStudent,
// updateData,
// deleteStudent,
//  deleteallStudents,

import { measureMemory } from "node:vm";
import Students from "../data/data.js";

export const getAllStudents = (req, res) => {
  try {
    res.status(200).json({
      message: "All students retreived",
      data: Students,
      length: Students.length,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const AddnewStudent = (req, res) => {
  try {
    let status = ["paid", "unpaid", "pending"];

    const { name, Semester, feeStatus, email, age, gender, course } = req.body;

    if (!status.includes(feeStatus)) {
      res.status(400).json({
        message: "your fees status is not valid ! plz chose in the list only ",
      });
      return;
    }
    // let uniqueId = 1001 ;

    // let lastStudent = Students[Students.length -1];
    // if(Students.length == 0 ){
    //       uniqueId = 1001 ;
    // }else {
    //      uniqueId =  lastStudent.id + 1;

    // }

    let uniqueId = 1001;

    for (let i = 0; i < Students.length; i++) {
      if (Students[i].id >= uniqueId) {
        uniqueId = Students[i].id + 1;
      }
    }

    const newStudent = {
      RollNo: Date.now().toLocaleString(),
      name,
      Semester,
      feeStatus,
      email,
      age,
      gender,
      course,
      id: uniqueId,
    };

    Students.push(newStudent);
    res.status(200).json({
      message: "todo was added susccessfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getStudentWithrollno = (req, res) => {
  try {
    const id = req.params.id;
    if (!id) {
      res.status(400).json({
        message: "please enter a valid ID",
      });
    }

    const Student = Students.find((s) => s.id == id);

    if (Student === undefined) {
      res.status(400).json({
        message: "Student ID not Found !",
      });
    }

    res.status(200).json({
      message: "student has been found",
      data: Student,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateData = (req, res) => {
  try {
    const newdata = req.body;
    const id = req.params.id;

    if (!id) {
      return res.status(400).json({
        message: "Please enter ID.",
      });
    }
    const index = Students.findIndex((s) => s.id == id);

    if (index == -1) {
      res.status(400).json({
        message: "please enter a valid id",
      });
    }

    const olddata = Students[index];

    Students[index] = { ...olddata, ...newdata };

    res.status(200).json({
      message: "Student was updated successfully!",
      data: Students[index],
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteStudent = (req, res) => {
  try {
    const id = req.params.id;

    if (!id) {
      res.status(400).json({
        message: "Plaese enter a ID",
      });
    }

    const index = Students.findIndex((s) => s.id == id);

    if (index == -1) {
      res.status(400).send("Id not found");
    }

    Students.splice(index, 1);

    res.status(200).json({
      message: "Student was deleted successfully!",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteallStudents = (req, res) => {
  try {
    Students.length = 0;

    res.status(200).json({
      message: "All students Removed successfuly ",
      data: Students.length,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
