package com.example.placement.service;

import java.util.List;
import com.example.placement.entity.College;

public interface CollegeService {

    College saveCollege(College college);

    List<College> getAllColleges();

    College getCollegeById(Long id);

    College updateCollege(Long id, College college);

    void deleteCollege(Long id);
}