package com.example.placement.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.placement.entity.Application;
import com.example.placement.service.ApplicationService;

@RestController
@RequestMapping("/application")
@CrossOrigin(origins = "http://localhost:5173")
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    @PostMapping("/save")
    public Application saveApplication(@RequestBody Application application) {
        return applicationService.saveApplication(application);
    }

    @GetMapping("/all")
    public List<Application> getAllApplications() {
        return applicationService.getAllApplications();
    }

    @GetMapping("/{id}")
    public Application getApplicationById(@PathVariable Long id) {
        return applicationService.getApplicationById(id);
    }

    @PutMapping("/update/{id}")
    public Application updateApplication(@PathVariable Long id,
                                         @RequestBody Application application) {
        return applicationService.updateApplication(id, application);
    }

    @DeleteMapping("/delete/{id}")
    public String deleteApplication(@PathVariable Long id) {
        applicationService.deleteApplication(id);
        return "Application Deleted Successfully";
    }

    @GetMapping("/student/{usn}")
    public List<Application> getApplicationsByUsn(@PathVariable String usn) {
        return applicationService.getApplicationsByUsn(usn);
    }

    // NEW API - Approve or Reject Application
    @PutMapping("/status/{id}")
    public Application updateApplicationStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        return applicationService.updateApplicationStatus(id, status);
    }
}