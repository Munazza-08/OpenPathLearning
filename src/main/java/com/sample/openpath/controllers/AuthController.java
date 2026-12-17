
package com.sample.openpath.controllers;

import com.sample.openpath.dto.request.RegisterRequest;
import com.sample.openpath.dto.request.LoginRequest;
import com.sample.openpath.dto.response.AuthResponse;
import com.sample.openpath.services.AuthService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(
            @Valid @RequestBody RegisterRequest request) {

        System.out.println("========== REGISTER API CALLED ==========");
        System.out.println("Name: " + request.getName());
        System.out.println("Email: " + request.getEmail());

        AuthResponse response = authService.register(request);

        System.out.println("Registration successful!");
        System.out.println("User ID: " + response.getUserId());
        System.out.println("Role: " + response.getRole());

        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @Valid @RequestBody LoginRequest request,
            HttpServletRequest httpRequest) {

        System.out.println("========== LOGIN API CALLED ==========");
        System.out.println("Email: " + request.getEmail());

        AuthResponse response =
                authService.login(request, httpRequest);

        System.out.println("Login successful!");
        System.out.println("User ID: " + response.getUserId());
        System.out.println("Role: " + response.getRole());

        return ResponseEntity.ok(response);
    }
}
