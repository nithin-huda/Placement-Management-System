package com.example.placement.service.impl;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.placement.dto.RegisterRequest;
import com.example.placement.dto.RegisterResponse;
import com.example.placement.entity.User;
import com.example.placement.repository.UserRepository;
import com.example.placement.service.RegisterService;

@Service
public class RegisterServiceImpl implements RegisterService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public RegisterResponse register(RegisterRequest request) {

        Optional<User> username = userRepository.findByUsername(request.getUsername());

        if (username.isPresent()) {
            return new RegisterResponse(false, "Username already exists");
        }

        Optional<User> email = userRepository.findByEmail(request.getEmail());

        if (email.isPresent()) {
            return new RegisterResponse(false, "Email already exists");
        }

        User user = new User();

        user.setName(request.getName());
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());
        user.setRole(request.getRole());
        user.setDesignation(request.getDesignation());
        user.setStatus(request.getStatus());

        userRepository.save(user);

        return new RegisterResponse(true, "Registration Successful");
    }

}