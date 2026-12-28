package com.example.placement.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.placement.entity.College;
import com.example.placement.repository.CollegeRepository;
import com.example.placement.service.CollegeService;

@Service
public class CollegeServiceImpl implements CollegeService {

    @Autowired
    private CollegeRepository collegeRepository;

    @Override
    public College saveCollege(College college) {
        return collegeRepository.save(college);
    }

    @Override
    public List<College> getAllColleges() {
        return collegeRepository.findAll();
    }

    @Override
    public College getCollegeById(Long id) {
        return collegeRepository.findById(id).orElse(null);
    }

    @Override
    public College updateCollege(Long id, College college) {

        College existingCollege = collegeRepository.findById(id).orElse(null);

        if (existingCollege != null) {

            existingCollege.setCollegeName(college.getCollegeName());
            existingCollege.setCollegeCode(college.getCollegeCode());
            existingCollege.setUniversity(college.getUniversity());
            existingCollege.setLocation(college.getLocation());
            existingCollege.setCity(college.getCity());
            existingCollege.setState(college.getState());
            existingCollege.setPhoneNo(college.getPhoneNo());
            existingCollege.setEmail(college.getEmail());
            existingCollege.setWebsite(college.getWebsite());

            return collegeRepository.save(existingCollege);
        }

        return null;
    }

    @Override
    public void deleteCollege(Long id) {
        collegeRepository.deleteById(id);
    }
}