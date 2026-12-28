package com.example.placement.service;

import java.util.List;

import com.example.placement.entity.Application;

public interface ApplicationService {

    Application saveApplication(Application application);

    List<Application> getAllApplications();

    Application getApplicationById(Long id);

    Application updateApplication(Long id, Application application);

    void deleteApplication(Long id);

    List<Application> getApplicationsByUsn(String usn);

    // NEW METHOD
    Application updateApplicationStatus(Long id, String status);

}