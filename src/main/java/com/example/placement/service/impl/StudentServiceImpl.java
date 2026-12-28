package com.example.placement.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.placement.entity.Student;
import com.example.placement.repository.StudentRepository;
import com.example.placement.service.StudentService;

@Service
public class StudentServiceImpl implements StudentService {

    @Autowired
    private StudentRepository studentRepository;

    @Override
    public Student saveStudent(Student student) {
        return studentRepository.save(student);
    }

    @Override
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    @Override
    public Student getStudentById(Integer sid) {
        return studentRepository.findById(sid).orElse(null);
    }

    @Override
    public Student getStudentByUserId(Long userId) {
        return studentRepository.findByUserId(userId);
    }

    @Override
    public Student updateStudent(Integer sid, Student student) {

        Student existingStudent = studentRepository.findById(sid).orElse(null);

        if (existingStudent != null) {

            existingStudent.setUserId(student.getUserId());
            existingStudent.setName(student.getName());
            existingStudent.setUsn(student.getUsn());
            existingStudent.setEmail(student.getEmail());
            existingStudent.setPhoneNo(student.getPhoneNo());
            existingStudent.setCollegeName(student.getCollegeName());
            existingStudent.setDepartment(student.getDepartment());
            existingStudent.setYear(student.getYear());
            existingStudent.setCgpa(student.getCgpa());
            existingStudent.setPlacementStatus(student.getPlacementStatus());

            return studentRepository.save(existingStudent);
        }

        return null;
    }

    @Override
    public void deleteStudent(Integer sid) {
        studentRepository.deleteById(sid);
    }
}