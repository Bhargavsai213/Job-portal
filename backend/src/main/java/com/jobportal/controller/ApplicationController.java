package com.jobportal.controller;

import com.jobportal.dto.ApplicationResponse;
import com.jobportal.dto.StatusRequest;
import com.jobportal.service.ApplicationService;

import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/applications")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @GetMapping("/mine")
    public List<ApplicationResponse> mine(Authentication auth) {
        return applicationService.myApplications(auth.getName());
    }

    @PutMapping("/{id}/status")
    public ApplicationResponse updateStatus(@PathVariable Integer id,
                                            @Valid @RequestBody StatusRequest request,
                                            Authentication auth) {
        return applicationService.updateStatus(id, request.getStatus(), auth.getName());
    }
}
