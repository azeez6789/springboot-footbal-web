package com.example.project.dto;

import org.springframework.web.multipart.MultipartFile;

public class FirstAidRequest {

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
    private String bio;

    private MultipartFile medicalReport;

    public FirstAidRequest() {
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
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

    public MultipartFile getMedicalReport() {
        return medicalReport;
    }

    public void setMedicalReport(MultipartFile medicalReport) {
        this.medicalReport = medicalReport;
    }
}