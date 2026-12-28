package com.example.placement.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.placement.entity.Placement;
import com.example.placement.repository.PlacementRepository;
import com.example.placement.service.PlacementService;

@Service
public class PlacementServiceImpl implements PlacementService {

    @Autowired
    private PlacementRepository placementRepository;

    @Override
    public Placement savePlacement(Placement placement) {
        return placementRepository.save(placement);
    }

    @Override
    public List<Placement> getAllPlacements() {
        return placementRepository.findAll();
    }

    @Override
    public Placement getPlacementById(Long id) {
        return placementRepository.findById(id).orElse(null);
    }

    @Override
    public Placement updatePlacement(Long id, Placement placement) {

        Placement existingPlacement = placementRepository.findById(id).orElse(null);

        if (existingPlacement != null) {

            existingPlacement.setCompanyName(placement.getCompanyName());
            existingPlacement.setJobRole(placement.getJobRole());
            existingPlacement.setPackageOffered(placement.getPackageOffered());
            existingPlacement.setDriveDate(placement.getDriveDate());
            existingPlacement.setLocation(placement.getLocation());
            existingPlacement.setEligibility(placement.getEligibility());
            existingPlacement.setVacancies(placement.getVacancies());
            existingPlacement.setStatus(placement.getStatus());

            return placementRepository.save(existingPlacement);
        }

        return null;
    }

    @Override
    public void deletePlacement(Long id) {
        placementRepository.deleteById(id);
    }
}