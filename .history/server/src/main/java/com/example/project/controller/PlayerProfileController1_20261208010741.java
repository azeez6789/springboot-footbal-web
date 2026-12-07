package com.example.project.controller;

import com.example.project.dto.FirstAidRequest;
import com.example.project.entity.FirstAidApplication;
import com.example.project.entity.PlayerProfile1;
import com.example.project.repository.PlayerProfileRepository1;
import com.example.project.service.FirstAidService;
import com.example.project.service.PlayerProfileService1;

import org.apache.tomcat.util.http.parser.MediaType;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDate;

@RestController
@RequestMapping("/api/player-profiles1")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175",
        "http://localhost:5176",
        "https://springboot-footbal-web-98uw.vercel.app"
})
public class PlayerProfileController1 {

    private final PlayerProfileService1 PlayerProfileService1;

    public PlayerProfileController1(PlayerProfileService1 PlayerProfileService1) {
        this.PlayerProfileService1 = PlayerProfileService1;
    }

    @PostMapping(value = "/applications", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> createApplication(
            @ModelAttribute FirstAidRequest request) {

        try {
            System.out.println("========== FIRST AID REQUEST ==========");
            System.out.println("User ID: " + request.getUserId());
            System.out.println("Full Name: " + request.getFullName());

            if (request.getMedicalReport() != null) {
                System.out.println(
                        "File: " +
                                request.getMedicalReport().getOriginalFilename());

                System.out.println(
                        "File size: " +
                                request.getMedicalReport().getSize());
            }

            FirstAidApplication saved = firstAidService.createApplication(request);

            return ResponseEntity.status(HttpStatus.CREATED).body(
                    Map.of(
                            "message",
                            "First Aid application submitted successfully",
                            "applicationId",
                            saved.getId()));

        } catch (IllegalArgumentException e) {

            return ResponseEntity.badRequest().body(
                    Map.of("message", e.getMessage()));

        } catch (IOException e) {

            e.printStackTrace();

            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(
                    Map.of("message", "Unable to save medical report"));
        }
    }

    @GetMapping
    public String testEndpoint() {
        return "Player Profile Controller is working";
    }

    @PostMapping(consumes = "multipart/form-data")
    public ResponseEntity<PlayerProfile1> createPlayerProfile(
            @RequestParam("fullName") String fullName,
            @RequestParam("emailAddress") String emailAddress,
            @RequestParam("teamName") String teamName,
            @RequestParam("uploadedAmount") Double uploadedAmount,
            @RequestParam("date") String date,
            @RequestParam("cname") String cname,
            @RequestParam("vname") String vname,
            @RequestParam(value = "paymentReceipt", required = false) MultipartFile paymentReceipt) {

        PlayerProfile1 profile = new PlayerProfile1();

        profile.setFullName(fullName);
        profile.setEmailAddress(emailAddress);
        profile.setTeamName(teamName);
        profile.setUploadedAmount(uploadedAmount);
        profile.setDate(LocalDate.parse(date));
        profile.setCname(cname);
        profile.setVname(vname);

        if (paymentReceipt != null && !paymentReceipt.isEmpty()) {
            profile.setPaymentReceipt(
                    paymentReceipt.getOriginalFilename());
        }

        PlayerProfile1 savedProfile = repository.save(profile);

        return ResponseEntity.ok(savedProfile);
    }
}