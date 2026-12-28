package com.example.placement.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.placement.entity.Application;
import com.example.placement.repository.ApplicationRepository;
import com.example.placement.service.ApplicationService;

@Service
public class ApplicationServiceImpl implements ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Override
    public Application saveApplication(Application application) {
        return applicationRepository.save(application);
    }

    @Override
    public List<Application> getAllApplications() {
        return applicationRepository.findAll();
    }

    @Override
    public Application getApplicationById(Long id) {
        return applicationRepository.findById(id).orElse(null);
    }

    @Override
    public Application updateApplication(Long id, Application application) {

        Application existing = applicationRepository.findById(id).orElse(null);

        if (existing != null) {
            existing.setStudentName(application.getStudentName());
            existing.setUsn(application.getUsn());
            existing.setCgpa(application.getCgpa());
            existing.setCompanyName(application.getCompanyName());
            existing.setJobRole(application.getJobRole());
            existing.setApplyDate(application.getApplyDate());
            existing.setStatus(application.getStatus());

            return applicationRepository.save(existing);
        }

        return null;
    }

    @Override
    public void deleteApplication(Long id) {
        applicationRepository.deleteById(id);
    }

    @Override
    public List<Application> getApplicationsByUsn(String usn) {
        return applicationRepository.findByUsn(usn);
    }

    // NEW METHOD
    @Override
    public Application updateApplicationStatus(Long id, String status) {

        Application application = applicationRepository.findById(id).orElse(null);

        if (application != null) {
            application.setStatus(status);
            return applicationRepository.save(application);
        }

        return null;
    }
}