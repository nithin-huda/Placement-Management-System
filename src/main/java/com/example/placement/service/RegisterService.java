package com.example.placement.service;

import com.example.placement.dto.RegisterRequest;
import com.example.placement.dto.RegisterResponse;

public interface RegisterService {

    RegisterResponse register(RegisterRequest registerRequest);

}