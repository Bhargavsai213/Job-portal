package com.jobportal.repository;

import com.jobportal.entity.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface JobRepository extends JpaRepository<Job, Integer> {

    List<Job> findByPostedByOrderByIdDesc(String postedBy);

    @Query("select j from Job j where lower(j.title) like lower(concat('%', :k, '%')) "
            + "or lower(j.company) like lower(concat('%', :k, '%')) "
            + "or lower(j.location) like lower(concat('%', :k, '%')) order by j.id desc")
    List<Job> search(@Param("k") String keyword);
}
