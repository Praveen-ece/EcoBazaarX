package com.ecobazzer.service;

import com.ecobazzer.model.PasswordResetToken;
import com.ecobazzer.model.User;
import com.ecobazzer.repository.PasswordResetTokenRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

@Service
public class PasswordResetTokenService {

    @Autowired
    private PasswordResetTokenRepository tokenRepository;

    public String generateResetToken(User user) {
        String token = UUID.randomUUID().toString();
        PasswordResetToken resetToken = new PasswordResetToken(token, user);
        tokenRepository.save(resetToken);
        return token;
    }

    public Optional<PasswordResetToken> findByToken(String token) {
        return tokenRepository.findByToken(token);
    }

    public void deleteByUser(User user) {
        Optional<PasswordResetToken> tokenOpt = tokenRepository.findByUser(user);
        if (tokenOpt.isPresent()) {
            tokenRepository.delete(tokenOpt.get());
        }
    }

    public boolean validateToken(String token) {
        Optional<PasswordResetToken> resetToken = findByToken(token);
        if (resetToken.isPresent() && resetToken.get().isExpired()) {
            tokenRepository.delete(resetToken.get());
            return false;
        }
        return resetToken.isPresent();
    }
}