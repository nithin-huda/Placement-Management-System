package com.example.placement.service;

import java.util.List;
import com.example.placement.entity.Placement;

public interface PlacementService {

    Placement savePlacement(Placement placement);

    List<Placement> getAllPlacements();

    Placement getPlacementById(Long id);

    Placement updatePlacement(Long id, Placement placement);

    void deletePlacement(Long id);
}