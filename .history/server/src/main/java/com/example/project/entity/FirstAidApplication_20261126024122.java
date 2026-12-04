package com.example.project.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "first_aid_applications")

public class FirstAidApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String userId;
    private String fullName;
    private String universityEmail;
    private String universityId;
    private String facultyId;
    private String injuryPart;
    private String playerPosition;
    private String position;
    private Integer age;
    private String jerseyNumber;

    @Column(length = 2000)
    private String bio;

    private String medicalReportFileName;
    private String medicalReportPath;

    private LocalDateTime submittedAt;

    @PrePersist
    public void onCreate() {
        submittedAt = LocalDateTime.now();
    }
}