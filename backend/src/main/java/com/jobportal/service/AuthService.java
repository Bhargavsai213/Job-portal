package com.jobportal.service;

import com.jobportal.dto.RegisterRequest;
import com.jobportal.entity.Role;
import com.jobportal.entity.User;
import com.jobportal.exception.ApiException;
import com.jobportal.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public User register(RegisterRequest request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new ApiException(HttpStatus.CONFLICT, "Email already registered");
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        Role role = request.getRole() == null ? Role.JOB_SEEKER : request.getRole();
        user.setRole(role);

        if (role == Role.RECRUITER) {
            if (isBlank(request.getCompany())
                    || isBlank(request.getCompanyLocation())
                    || isBlank(request.getPhone())) {
                throw new ApiException(HttpStatus.BAD_REQUEST,
                        "Company name, company location, and phone are required for recruiters");
            }
            user.setCompany(request.getCompany());
            user.setCompanyLocation(request.getCompanyLocation());
            user.setPhone(request.getPhone());
        }

        return userRepository.save(user);
    }

    public String login(String email, String password) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Invalid email or password"));

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
        }

        return jwtService.generateToken(user.getEmail(), user.getRole().name());
    }

    private boolean isBlank(String s) {
        return s == null || s.isBlank();
    }
}
