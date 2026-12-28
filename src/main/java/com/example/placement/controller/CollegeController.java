package com.example.placement.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.placement.entity.College;
import com.example.placement.service.CollegeService;

@RestController
@RequestMapping("/college")
@CrossOrigin(origins = "http://localhost:5173")
public class CollegeController {

    @Autowired
    private CollegeService collegeService;

    @PostMapping("/save")
    public College saveCollege(@RequestBody College college) {
        return collegeService.saveCollege(college);
    }

    @GetMapping("/all")
    public List<College> getAllColleges() {
        return collegeService.getAllColleges();
    }

    @GetMapping("/{id}")
    public College getCollegeById(@PathVariable Long id) {
        return collegeService.getCollegeById(id);
    }

    @PutMapping("/update/{id}")
    public College updateCollege(@PathVariable Long id, @RequestBody College college) {
        return collegeService.updateCollege(id, college);
    }

    @DeleteMapping("/delete/{id}")
    public String deleteCollege(@PathVariable Long id) {
        collegeService.deleteCollege(id);
        return "College Deleted Successfully";
    }
}