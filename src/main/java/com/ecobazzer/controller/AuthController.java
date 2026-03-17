package com.ecobazzer.controller;

import com.ecobazzer.dto.*;
import com.ecobazzer.model.User;
import com.ecobazzer.service.EmailService;
import com.ecobazzer.service.PasswordResetTokenService;
import com.ecobazzer.service.UserService;
import com.ecobazzer.utils.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.net.URISyntaxException;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserService userService;

    @Autowired
    private PasswordResetTokenService tokenService;

    @Autowired
    private EmailService emailService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

    @PostMapping("/register/user")
    public ResponseEntity<?> registerUser(@RequestBody RegisterRequest registerRequest) {
        // Check if username or email already exists
        if (userService.existsByUsername(registerRequest.getUsername())) {
            return ResponseEntity.badRequest().body("Error: Username is already taken!");
        }

        if (userService.existsByEmail(registerRequest.getEmail())) {
            return ResponseEntity.badRequest().body("Error: Email is already in use!");
        }

        // Set role as USER for user registration
        registerRequest.setRole(com.ecobazzer.model.enums.Role.USER);
        
        User user = userService.registerUser(registerRequest);
        return ResponseEntity.ok("User registered successfully!");
    }

    @PostMapping("/register/seller")
    public ResponseEntity<?> registerSeller(@RequestBody RegisterRequest registerRequest) {
        // Check if username or email already exists
        if (userService.existsByUsername(registerRequest.getUsername())) {
            return ResponseEntity.badRequest().body("Error: Username is already taken!");
        }

        if (userService.existsByEmail(registerRequest.getEmail())) {
            return ResponseEntity.badRequest().body("Error: Email is already in use!");
        }

        // Set role as SELLER for seller registration
        registerRequest.setRole(com.ecobazzer.model.enums.Role.SELLER);
        
        User user = userService.registerUser(registerRequest);
        return ResponseEntity.ok("Seller registered successfully!");
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody LoginRequest loginRequest) {
        try {
            Authentication authentication = userService.authenticate(loginRequest.getUsername(), loginRequest.getPassword());
            
            User user = (User) authentication.getPrincipal();
            String jwt = jwtUtil.generateToken(user);
            
            return ResponseEntity.ok(new JwtResponse(
                    jwt,
                    "Bearer",
                    user.getId(),
                    user.getUsername(),
                    user.getEmail(),
                    user.getRole().name()
            ));
        } catch (BadCredentialsException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
        }
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody ForgotPasswordRequest request) throws URISyntaxException {
        User user = userService.findByEmail(request.getEmail())
                .orElse(null);

        if (user == null) {
            // Don't reveal if email exists or not for security reasons
            return ResponseEntity.ok("If the email exists, a reset link has been sent.");
        }

        String token = tokenService.generateResetToken(user);
        String resetUrl = "http://localhost:3000/reset-password?token=" + token; // Assuming frontend runs on port 3000
        
        emailService.sendPasswordResetEmail(user.getEmail(), resetUrl);
        
        return ResponseEntity.ok("Password reset link has been sent to your email.");
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody ResetPasswordRequest request) {
        if (!tokenService.validateToken(request.getToken())) {
            return ResponseEntity.badRequest().body("Invalid or expired token");
        }

        // Get user from token
        var token = tokenService.findByToken(request.getToken()).get();
        User user = token.getUser();

        // Update user's password
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userService.save(user);

        // Delete the used token
        tokenService.deleteByUser(user);

        return ResponseEntity.ok("Password reset successfully");
    }

    @GetMapping("/admin")
    public ResponseEntity<String> adminAccess() {
        User currentUser = userService.getCurrentUser();
        if (currentUser != null && currentUser.getRole() == com.ecobazzer.model.enums.Role.ADMIN) {
            return ResponseEntity.ok("Welcome Admin! You have access to admin resources.");
        } else {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access denied. Admin privileges required.");
        }
    }
}