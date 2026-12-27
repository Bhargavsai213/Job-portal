package com.jobportal.repository;

import com.jobportal.entity.JobApplication;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface JobApplicationRepository extends JpaRepository<JobApplication, Integer> {

    boolean existsByJobIdAndApplicantEmail(Integer jobId, String applicantEmail);

    List<JobApplication> findByApplicantEmailOrderByAppliedAtDesc(String applicantEmail);

    List<JobApplication> findByJobIdOrderByAppliedAtDesc(Integer jobId);

    void deleteByJobId(Integer jobId);
}
