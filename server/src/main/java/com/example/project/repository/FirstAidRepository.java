package com.example.project.repository;

import com.example.project.entity.FirstAidApplication;
import org.springframework.data.jpa.repository.JpaRepository;

/*this code for fetching  from datbase first aid form data */
public interface FirstAidRepository
                extends JpaRepository<FirstAidApplication, Long> {

}