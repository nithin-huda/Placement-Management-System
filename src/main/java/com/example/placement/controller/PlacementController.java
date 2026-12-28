package com.example.placement.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.placement.entity.Placement;
import com.example.placement.service.PlacementService;

@RestController
@RequestMapping("/placement")
@CrossOrigin(origins = "http://localhost:5173")
public class PlacementController {

    @Autowired
    private PlacementService placementService;

    @PostMapping("/save")
    public Placement savePlacement(@RequestBody Placement placement) {
        return placementService.savePlacement(placement);
    }

    @GetMapping("/all")
    public List<Placement> getAllPlacements() {
        return placementService.getAllPlacements();
    }

    @GetMapping("/{id}")
    public Placement getPlacementById(@PathVariable Long id) {
        return placementService.getPlacementById(id);
    }

    @PutMapping("/update/{id}")
    public Placement updatePlacement(@PathVariable Long id,
                                     @RequestBody Placement placement) {
        return placementService.updatePlacement(id, placement);
    }

    @DeleteMapping("/delete/{id}")
    public String deletePlacement(@PathVariable Long id) {
        placementService.deletePlacement(id);
        return "Placement Deleted Successfully";
    }
}