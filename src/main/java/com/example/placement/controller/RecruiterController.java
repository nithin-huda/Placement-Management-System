package com.example.placement.controller;

import com.example.placement.entity.Recruiter;
import com.example.placement.service.RecruiterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/recruiter")
@CrossOrigin(origins = "http://localhost:5173")
public class RecruiterController {

    @Autowired
    private RecruiterService recruiterService;

    @PostMapping("/save")
    public Recruiter saveRecruiter(@RequestBody Recruiter recruiter) {
        return recruiterService.saveRecruiter(recruiter);
    }

    @GetMapping("/all")
    public List<Recruiter> getAllRecruiters() {
        return recruiterService.getAllRecruiters();
    }

    @GetMapping("/{id}")
    public Recruiter getRecruiterById(@PathVariable Long id) {
        return recruiterService.getRecruiterById(id);
    }

    @PutMapping("/update/{id}")
    public Recruiter updateRecruiter(@PathVariable Long id,
                                     @RequestBody Recruiter recruiter) {
        return recruiterService.updateRecruiter(id, recruiter);
    }

    @DeleteMapping("/delete/{id}")
    public String deleteRecruiter(@PathVariable Long id) {
        recruiterService.deleteRecruiter(id);
        return "Recruiter deleted successfully";
    }
}