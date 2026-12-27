package com.jobportal.controller;

import com.jobportal.dto.ApplicationResponse;
import com.jobportal.dto.JobRequest;
import com.jobportal.entity.Job;
import com.jobportal.service.ApplicationService;
import com.jobportal.service.JobService;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/jobs")
public class JobController {

    private final JobService jobService;
    private final ApplicationService applicationService;

    public JobController(JobService jobService, ApplicationService applicationService) {
        this.jobService = jobService;
        this.applicationService = applicationService;
    }

    @GetMapping
    public List<Job> getJobs(@RequestParam(required = false) String keyword) {
        return jobService.getJobs(keyword);
    }

    @GetMapping("/mine")
    public List<Job> getMyJobs(Authentication auth) {
        return jobService.getMyJobs(auth.getName());
    }

    @GetMapping("/{id}")
    public Job getJobById(@PathVariable Integer id) {
        return jobService.getJobById(id);
    }

    @PostMapping
    public ResponseEntity<Job> createJob(@Valid @RequestBody JobRequest request, Authentication auth) {
        return ResponseEntity.status(201).body(jobService.createJob(request, auth.getName()));
    }

    @PutMapping("/{id}")
    public Job updateJob(@PathVariable Integer id,
                         @Valid @RequestBody JobRequest request,
                         Authentication auth) {
        return jobService.updateJob(id, request, auth.getName());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteJob(@PathVariable Integer id, Authentication auth) {
        jobService.deleteJob(id, auth.getName());
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/apply")
    public ResponseEntity<ApplicationResponse> apply(@PathVariable Integer id, Authentication auth) {
        return ResponseEntity.status(201).body(applicationService.apply(id, auth.getName()));
    }

    @GetMapping("/{id}/applications")
    public List<ApplicationResponse> applicationsForJob(@PathVariable Integer id, Authentication auth) {
        return applicationService.applicationsForJob(id, auth.getName());
    }
}
