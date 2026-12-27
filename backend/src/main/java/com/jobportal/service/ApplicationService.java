package com.jobportal.service;

import com.jobportal.dto.ApplicationResponse;
import com.jobportal.entity.ApplicationStatus;
import com.jobportal.entity.Job;
import com.jobportal.entity.JobApplication;
import com.jobportal.entity.User;
import com.jobportal.exception.ApiException;
import com.jobportal.repository.JobApplicationRepository;
import com.jobportal.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ApplicationService {

    private final JobApplicationRepository applicationRepository;
    private final UserRepository userRepository;
    private final JobService jobService;

    public ApplicationService(JobApplicationRepository applicationRepository,
                              UserRepository userRepository,
                              JobService jobService) {
        this.applicationRepository = applicationRepository;
        this.userRepository = userRepository;
        this.jobService = jobService;
    }

    public ApplicationResponse apply(Integer jobId, String email) {
        Job job = jobService.getJobById(jobId);

        if (applicationRepository.existsByJobIdAndApplicantEmail(jobId, email)) {
            throw new ApiException(HttpStatus.CONFLICT, "You have already applied to this job");
        }

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "User not found"));

        JobApplication application = new JobApplication();
        application.setJob(job);
        application.setApplicantEmail(email);
        application.setApplicantName(user.getName());

        return new ApplicationResponse(applicationRepository.save(application));
    }

    public List<ApplicationResponse> myApplications(String email) {
        return applicationRepository.findByApplicantEmailOrderByAppliedAtDesc(email)
                .stream().map(ApplicationResponse::new).toList();
    }

    public List<ApplicationResponse> applicationsForJob(Integer jobId, String recruiterEmail) {
        jobService.getOwnedJob(jobId, recruiterEmail);
        return applicationRepository.findByJobIdOrderByAppliedAtDesc(jobId)
                .stream().map(ApplicationResponse::new).toList();
    }

    public ApplicationResponse updateStatus(Integer applicationId,
                                            ApplicationStatus status,
                                            String recruiterEmail) {
        JobApplication application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Application not found"));

        jobService.getOwnedJob(application.getJob().getId(), recruiterEmail);

        application.setStatus(status);
        return new ApplicationResponse(applicationRepository.save(application));
    }
}
