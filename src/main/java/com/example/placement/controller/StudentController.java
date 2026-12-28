package com.example.placement.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.placement.entity.Student;
import com.example.placement.service.StudentService;

@RestController
@RequestMapping("/student")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {

    @Autowired
    private StudentService studentService;

    @PostMapping("/save")
    public Student saveStudent(@RequestBody Student student) {
        return studentService.saveStudent(student);
    }

    @GetMapping("/all")
    public List<Student> getAllStudents() {
        return studentService.getAllStudents();
    }

    @GetMapping("/{sid}")
    public Student getStudentById(@PathVariable Integer sid) {
        return studentService.getStudentById(sid);
    }

    @GetMapping("/user/{userId}")
    public Student getStudentByUserId(@PathVariable Long userId) {
        return studentService.getStudentByUserId(userId);
    }

    @PutMapping("/update/{sid}")
    public Student updateStudent(@PathVariable Integer sid, @RequestBody Student student) {
        return studentService.updateStudent(sid, student);
    }

    @DeleteMapping("/delete/{sid}")
    public String deleteStudent(@PathVariable Integer sid) {
        studentService.deleteStudent(sid);
        return "Student Deleted Successfully";
    }
}