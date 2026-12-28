package com.example.placement.service.impl;

import com.example.placement.entity.Recruiter;
import com.example.placement.repository.RecruiterRepository;
import com.example.placement.service.RecruiterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RecruiterServiceImpl implements RecruiterService {

    @Autowired
    private RecruiterRepository recruiterRepository;

    @Override
    public Recruiter saveRecruiter(Recruiter recruiter) {
        return recruiterRepository.save(recruiter);
    }

    @Override
    public List<Recruiter> getAllRecruiters() {
        return recruiterRepository.findAll();
    }

    @Override
    public Recruiter getRecruiterById(Long id) {
        return recruiterRepository.findById(id).orElse(null);
    }

    @Override
    public Recruiter updateRecruiter(Long id, Recruiter recruiter) {

        Recruiter existingRecruiter = recruiterRepository.findById(id).orElse(null);

        if (existingRecruiter != null) {

            existingRecruiter.setCompanyName(recruiter.getCompanyName());
            existingRecruiter.setHrName(recruiter.getHrName());
            existingRecruiter.setEmail(recruiter.getEmail());
            existingRecruiter.setPhone(recruiter.getPhone());
            existingRecruiter.setIndustry(recruiter.getIndustry());
            existingRecruiter.setWebsite(recruiter.getWebsite());
            existingRecruiter.setAddress(recruiter.getAddress());

            return recruiterRepository.save(existingRecruiter);
        }

        return null;
    }

    @Override
    public void deleteRecruiter(Long id) {
        recruiterRepository.deleteById(id);
    }
}