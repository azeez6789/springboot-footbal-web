package com.example.project.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

import org.aspectj.lang.annotation.Before;
import org.hibernate.Hibernate;

@Entity
@Table(name = "first_aid_applications")
public class FirstAidApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;

    private String fullName;

    private String universityEmail;

    private String universityId;

    private String facultyId;

    private String injuryPart;

    private String playerPosition;

    private String position;

    private Integer age;

    private String jerseyNumber;

    // Without @Column(columnDefinition = "TEXT")
    // Hibernate normally creates a database column with the VARCHAR data type.
    // Usually supports up to 255 characters by default.
    // Suitable forshort text values.

    @Column(columnDefinition = "TEXT")
    private String bio;

    // With @Column(columnDefinition = "TEXT")
    // Hibernate creates a database column using the SQL TEXT data type.
    // Supports much longer text.
    // Suitable for large descriptions and long file paths.

    private String medicalReportFileName;

    @Column(columnDefinition = "TEXT")
    private String medicalReportPath;

    private LocalDateTime submittedAt;

    public FirstAidApplication() {
    }

    // @PrePersist is a JPA lifecycle annotation used to automatically execute a
    // method before a new record is saved (inserted) into the database for the
    // first time.
    // PrePersist = Before saving a new record.
    // PreUpdate = Before updating an existing record.

    @PrePersist
    public void onCreate() {
        submittedAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getUniversityEmail() {
        return universityEmail;
    }

    public void setUniversityEmail(String universityEmail) {
        this.universityEmail = universityEmail;
    }

    public String getUniversityId() {
        return universityId;
    }

    public void setUniversityId(String universityId) {
        this.universityId = universityId;
    }

    public String getFacultyId() {
        return facultyId;
    }

    public void setFacultyId(String facultyId) {
        this.facultyId = facultyId;
    }

    public String getInjuryPart() {
        return injuryPart;
    }

    public void setInjuryPart(String injuryPart) {
        this.injuryPart = injuryPart;
    }

    public String getPlayerPosition() {
        return playerPosition;
    }

    public void setPlayerPosition(String playerPosition) {
        this.playerPosition = playerPosition;
    }

    public String getPosition() {
        return position;
    }

    public void setPosition(String position) {
        this.position = position;
    }

    public Integer getAge() {
        return age;
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public String getJerseyNumber() {
        return jerseyNumber;
    }

    public void setJerseyNumber(String jerseyNumber) {
        this.jerseyNumber = jerseyNumber;
    }

    public String getBio() {
        return bio;
    }

    public void setBio(String bio) {
        this.bio = bio;
    }

    public String getMedicalReportFileName() {
        return medicalReportFileName;
    }

    public void setMedicalReportFileName(String medicalReportFileName) {
        this.medicalReportFileName = medicalReportFileName;
    }

    public String getMedicalReportPath() {
        return medicalReportPath;
    }

    public void setMedicalReportPath(String medicalReportPath) {
        this.medicalReportPath = medicalReportPath;
    }

    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }

    public void setSubmittedAt(LocalDateTime submittedAt) {
        this.submittedAt = submittedAt;
    }
}