package com.example.project.service;

import com.example.project.dto.FirstAidRequest;
import com.example.project.entity.FirstAidApplication;
import com.example.project.repository.FirstAidRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;

import java.util.List;
import java.util.UUID;

@Service
public class FirstAidService {

    {
        /*
         * fetching process code 21 to 31
         * 23 is variable declaration
         * 
         * define repositry class in 27 and 31 line functions
         * 
         * 
         * public List<FirstAidApplication> getAllApplications() {
         * return FirstAidRepository.findAll();
         * }
         * 
         * public FirstAidService(FirstAidRepository repository) {
         * this.FirstAidRepository = repository; =>>>>>>>>>>>> why canot use this bcz
         * FirstAidRepository is an interface, not an object. You cannot call the
         * instance method findAll() directly on it.
         * }
         */}

    private final FirstAidRepository repository;

    public List<FirstAidApplication> getAllApplications() {
        return repository.findAll();
    }

    public FirstAidService(FirstAidRepository repository) {
        this.repository = repository;
    }

    @Value("${app.upload.dir:uploads/medical-reports}")
    private String uploadDirectory;

    public FirstAidApplication createApplication(
            FirstAidRequest request) throws IOException {

        FirstAidApplication application = new FirstAidApplication();

        try {
            if (request.getUserId() == null ||
                    request.getUserId().trim().isEmpty()) {
                throw new IllegalArgumentException("User ID is required.");
            }

            application.setUserId(
                    Long.valueOf(request.getUserId().trim()));

        } catch (NumberFormatException e) {
            throw new IllegalArgumentException(
                    "User ID must contain numbers only.");
        }
        application.setFullName(request.getFullName());
        application.setUniversityEmail(request.getUniversityEmail());
        application.setUniversityId(request.getUniversityId());
        application.setFacultyId(request.getFacultyId());
        application.setInjuryPart(request.getInjuryPart());
        application.setPlayerPosition(request.getPlayerPosition());
        application.setPosition(request.getPosition());
        application.setAge(request.getAge());
        application.setJerseyNumber(request.getJerseyNumber());
        application.setBio(request.getBio());

        MultipartFile file = request.getMedicalReport();

        if (file != null && !file.isEmpty()) {

            String originalName = file.getOriginalFilename();

            String extension = "";

            if (originalName != null && originalName.contains(".")) {
                extension = originalName.substring(
                        originalName.lastIndexOf(".")).toLowerCase();
            }

            if (!extension.matches("\\.(pdf|jpg|jpeg|png)")) {
                throw new IllegalArgumentException(
                        "Only PDF, JPG, JPEG and PNG files are allowed.");
            }

            if (file.getSize() > 5 * 1024 * 1024) {
                throw new IllegalArgumentException(
                        "Medical report must not exceed 5 MB.");
            }

            Path directory = Paths.get(uploadDirectory)
                    .toAbsolutePath()
                    .normalize();

            Files.createDirectories(directory);

            String storedName = UUID.randomUUID() + extension;

            Path target = directory.resolve(storedName);

            file.transferTo(target.toFile());

            application.setMedicalReportFileName(originalName);
            application.setMedicalReportPath(target.toString());
        }

        return repository.save(application);
    }
}