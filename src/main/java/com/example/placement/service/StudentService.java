package com.example.placement.service;

import java.util.List;

import com.example.placement.entity.Student;

public interface StudentService {

    Student saveStudent(Student student);

    List<Student> getAllStudents();

    Student getStudentById(Integer sid);

    Student getStudentByUserId(Long userId);

    Student updateStudent(Integer sid, Student student);

    void deleteStudent(Integer sid);
}