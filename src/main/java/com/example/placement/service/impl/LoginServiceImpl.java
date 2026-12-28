package com.example.placement.service.impl;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.placement.dto.LoginRequest;
import com.example.placement.dto.LoginResponse;
import com.example.placement.entity.Admin;
import com.example.placement.entity.User;
import com.example.placement.repository.AdminRepository;
import com.example.placement.repository.UserRepository;
import com.example.placement.service.LoginService;

@Service
public class LoginServiceImpl implements LoginService {

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public LoginResponse login(LoginRequest loginRequest) {

        // ADMIN LOGIN
        if ("ADMIN".equalsIgnoreCase(loginRequest.getRole())) {

            Optional<Admin> admin = adminRepository.findByUsernameAndPassword(
                    loginRequest.getUsername(),
                    loginRequest.getPassword());

            if (admin.isPresent()) {
                return new LoginResponse(
                        true,
                        "Login Successful",
                        "ADMIN");
            } else {
                return new LoginResponse(
                        false,
                        "Invalid Username or Password",
                        null);
            }
        }

        // USER LOGIN
        Optional<User> user = userRepository.findByUsernameAndPasswordAndRole(
                loginRequest.getUsername(),
                loginRequest.getPassword(),
                loginRequest.getRole());

        if (user.isPresent()) {
        	return new LoginResponse(
        	        true,
        	        "Login Successful",
        	        user.get().getRole(),
        	        user.get().getId());
        }

        return new LoginResponse(
                false,
                "Invalid Username, Password or Role",
                null);
    }
}