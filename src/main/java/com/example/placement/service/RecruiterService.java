package com.example.placement.service;

import com.example.placement.entity.Recruiter;

import java.util.List;

public interface RecruiterService {

    Recruiter saveRecruiter(Recruiter recruiter);

    List<Recruiter> getAllRecruiters();

    Recruiter getRecruiterById(Long id);

    Recruiter updateRecruiter(Long id, Recruiter recruiter);

    void deleteRecruiter(Long id);
}