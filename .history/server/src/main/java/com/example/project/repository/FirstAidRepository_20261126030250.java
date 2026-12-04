package com.example.project.repository;

import com.example.project.entity.FirstAidApplication;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FirstAidRepository
        extends JpaRepository<FirstAidApplication, Long> {

}