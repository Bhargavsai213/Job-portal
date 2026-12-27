package com.jobportal.dto;

import com.jobportal.entity.ApplicationStatus;
import com.jobportal.entity.JobApplication;

import java.time.LocalDateTime;

public class ApplicationResponse {

    private Integer id;
    private Integer jobId;
    private String jobTitle;
    private String company;
    private String location;
    private String applicantName;
    private String applicantEmail;
    private ApplicationStatus status;
    private LocalDateTime appliedAt;

    public ApplicationResponse(JobApplication a) {
        this.id = a.getId();
        this.jobId = a.getJob().getId();
        this.jobTitle = a.getJob().getTitle();
        this.company = a.getJob().getCompany();
        this.location = a.getJob().getLocation();
        this.applicantName = a.getApplicantName();
        this.applicantEmail = a.getApplicantEmail();
        this.status = a.getStatus();
        this.appliedAt = a.getAppliedAt();
    }

    public Integer getId() { return id; }
    public Integer getJobId() { return jobId; }
    public String getJobTitle() { return jobTitle; }
    public String getCompany() { return company; }
    public String getLocation() { return location; }
    public String getApplicantName() { return applicantName; }
    public String getApplicantEmail() { return applicantEmail; }
    public ApplicationStatus getStatus() { return status; }
    public LocalDateTime getAppliedAt() { return appliedAt; }
}
