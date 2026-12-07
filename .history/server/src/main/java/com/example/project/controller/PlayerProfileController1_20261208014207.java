
package com.example.project.controller;

import com.example.project.entity.PlayerProfile1;
import com.example.project.service.PlayerProfileService1;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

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

    private final PlayerProfileService1 playerProfileService;

    public PlayerProfileController1(PlayerProfileService1 playerProfileService) {
        this.playerProfileService = playerProfileService;
    }

    // GET: Retrieve all tournament applications
    @GetMapping
    public ResponseEntity<List<PlayerProfile1>> getAllPlayerProfiles() {

        List<PlayerProfile1> applications =
                playerProfileService.getAllPlayerProfiles();

        return ResponseEntity.ok(applications);
    }

    // POST: Create a new tournament application
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> createPlayerProfile(
            @RequestParam("fullName") String fullName,
            @RequestParam("emailAddress") String emailAddress,
            @RequestParam("teamName") String teamName,
            @RequestParam("uploadedAmount") Double uploadedAmount,
            @RequestParam("date") String date,
            @RequestParam("cname") String cname,
            @RequestParam("vname") String vname,
            @RequestParam(value = "paymentReceipt", required = false)
            MultipartFile paymentReceipt) {

        try {
            System.out.println("========== TOURNAMENT APPLICATION REQUEST ==========");
            System.out.println("Full Name: " + fullName);
            System.out.println("Email Address: " + emailAddress);
        PlayerProfile1 playerProfileServic;
        PlayerProfile1 savedProfile = playerProfileServic
        return null;

            if (paymentReceipt != null && !paymentReceipt.isEmpty()) {
                System.out.println(
                        "File: " + paymentReceipt.getOriginalFilename());

                System.out.println(
                        "File size: " + paymentReceipt.getSize());
            }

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

            PlayerProfile1 savedProfile =
                    playerProfileService.createPlayerProfile(profile);

            return ResponseEntity.status(HttpStatus.CREATED).body(
                    Map.of(
                            "message",
                            "Tournament application submitted successfully",
                            "applicationId",
                            savedProfile.getId()));

        } catch (IllegalArgumentException e) {

            return ResponseEntity.badRequest().body(
                    Map.of("message", e.getMessage()));

        } catch (Exception e) {

            e.printStackTrace();

            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(
                    Map.of("message", "Unable to submit tournament application"));
        }
    }
}

/*
 * Your controller has:
 *
 * @RequestMapping("/api/player-profiles1")
 *
 * This means all endpoints inside this controller start with:
 *
 * http://localhost:8081/api/player-profiles1
 */
