package com.jobportal.service;

import com.jobportal.dto.JobRequest;
import com.jobportal.entity.Job;
import com.jobportal.exception.ApiException;
import com.jobportal.exception.JobNotFoundException;
import com.jobportal.repository.JobApplicationRepository;
import com.jobportal.repository.JobRepository;

import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class JobService {

    private final JobRepository jobRepository;
    private final JobApplicationRepository applicationRepository;

    public JobService(JobRepository jobRepository,
                      JobApplicationRepository applicationRepository) {
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
    }

    public Job createJob(JobRequest request, String recruiterEmail) {
        Job job = new Job();
        copy(request, job);
        job.setPostedBy(recruiterEmail);
        return jobRepository.save(job);
    }

    public List<Job> getJobs(String keyword) {
        if (keyword == null || keyword.isBlank()) {
            return jobRepository.findAll(Sort.by(Sort.Direction.DESC, "id"));
        }
        return jobRepository.search(keyword.trim());
    }

    public List<Job> getMyJobs(String recruiterEmail) {
        return jobRepository.findByPostedByOrderByIdDesc(recruiterEmail);
    }

    public Job getJobById(Integer id) {
        return jobRepository.findById(id)
                .orElseThrow(() -> new JobNotFoundException("Job not found with id: " + id));
    }

    public Job updateJob(Integer id, JobRequest request, String recruiterEmail) {
        Job job = getOwnedJob(id, recruiterEmail);
        copy(request, job);
        return jobRepository.save(job);
    }

    @Transactional
    public void deleteJob(Integer id, String recruiterEmail) {
        Job job = getOwnedJob(id, recruiterEmail);
        applicationRepository.deleteByJobId(job.getId());
        jobRepository.delete(job);
    }

    public Job getOwnedJob(Integer id, String recruiterEmail) {
        Job job = getJobById(id);
        if (job.getPostedBy() == null || !job.getPostedBy().equalsIgnoreCase(recruiterEmail)) {
            throw new ApiException(HttpStatus.FORBIDDEN, "You can only manage your own jobs");
        }
        return job;
    }

    private void copy(JobRequest request, Job job) {
        job.setTitle(request.getTitle());
        job.setCompany(request.getCompany());
        job.setLocation(request.getLocation());
        job.setSalary(request.getSalary());
        job.setDescription(request.getDescription());
    }
}
