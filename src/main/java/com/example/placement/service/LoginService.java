package com.example.placement.service;

import com.example.placement.dto.LoginRequest;
import com.example.placement.dto.LoginResponse;

public interface LoginService {

    LoginResponse login(LoginRequest loginRequest);

}