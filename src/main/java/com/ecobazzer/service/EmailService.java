package com.ecobazzer.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    @Async
    public void sendPasswordResetEmail(String to, String resetLink) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true);

            helper.setTo(to);
            helper.setSubject("Password Reset Request");
            helper.setText(
                "<div style='font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;'>" +
                "<h2 style='color: #333;'>Password Reset Request</h2>" +
                "<p>Hello,</p>" +
                "<p>You have requested to reset your password. Click the link below to reset your password:</p>" +
                "<a href='" + resetLink + "' " +
                "style='display: inline-block; padding: 12px 24px; background-color: #007bff; color: white; " +
                "text-decoration: none; border-radius: 4px; margin: 10px 0;'>Reset Password</a>" +
                "<p>If you did not request this, please ignore this email.</p>" +
                "<p>The link will expire in 24 hours.</p>" +
                "<p>Best regards,<br/>Ecobazzer Team</p>" +
                "</div>", true);

            mailSender.send(message);
        } catch (MessagingException e) {
            throw new RuntimeException("Failed to send email", e);
        }
    }
}