package com.example.placement.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.placement.dto.RegisterRequest;
import com.example.placement.dto.RegisterResponse;
import com.example.placement.service.RegisterService;

@RestController
@RequestMapping("/register")
@CrossOrigin(origins = "http://localhost:5173")
public class RegisterController {

    @Autowired
    private RegisterService registerService;

    @PostMapping
    public RegisterResponse register(@RequestBody RegisterRequest request) {

        return registerService.register(request);

    }

}