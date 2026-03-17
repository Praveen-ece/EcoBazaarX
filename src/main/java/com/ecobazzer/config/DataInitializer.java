package com.ecobazzer.config;

import com.ecobazzer.model.User;
import com.ecobazzer.model.enums.Role;
import com.ecobazzer.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initUsers(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            createIfNotExists(userRepository, passwordEncoder, "admin",       "admin@ecobazzer.com",    "admin123",   Role.ADMIN);
            createIfNotExists(userRepository, passwordEncoder, "green_seller","green@ecobazzer.com",    "admin123",   Role.SELLER);
            createIfNotExists(userRepository, passwordEncoder, "eco_store",   "ecostore@ecobazzer.com", "admin123",   Role.SELLER);
            createIfNotExists(userRepository, passwordEncoder, "john_buyer",  "john@example.com",       "admin123",   Role.USER);
            createIfNotExists(userRepository, passwordEncoder, "priya_user",  "priya@example.com",      "admin123",   Role.USER);
            createIfNotExists(userRepository, passwordEncoder, "rahul_user",  "rahul@example.com",      "admin123",   Role.USER);
        };
    }

    private void createIfNotExists(UserRepository repo, PasswordEncoder encoder,
                                   String username, String email, String password, Role role) {
        if (!repo.existsByUsername(username)) {
            User u = new User();
            u.setUsername(username);
            u.setEmail(email);
            u.setPassword(encoder.encode(password));
            u.setRole(role);
            u.setEnabled(true);
            repo.save(u);
            System.out.println("Created user: " + username);
        } else {
            // Always update password to ensure it's correct
            repo.findByUsername(username).ifPresent(u -> {
                u.setPassword(encoder.encode(password));
                repo.save(u);
            });
        }
    }
}
