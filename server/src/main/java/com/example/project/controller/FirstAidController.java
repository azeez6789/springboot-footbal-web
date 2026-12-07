
package com.example.project.controller;

import com.example.project.dto.FirstAidRequest;
import com.example.project.entity.FirstAidApplication;
import com.example.project.service.FirstAidService;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/first-aid")
@CrossOrigin(origins = "http://localhost:5174")
public class FirstAidController {

    private final FirstAidService firstAidService;

    public FirstAidController(FirstAidService firstAidService) {
        this.firstAidService = firstAidService;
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

    // GET: Retrieve all first-aid applications and we imprt list function work with
    // we imprt list function work with fetching process
    @GetMapping("/applications")
    public ResponseEntity<List<FirstAidApplication>> getAllApplications() {

        List<FirstAidApplication> applications = firstAidService.getAllApplications();

        return ResponseEntity.ok(applications);
    }
}

/*
 * Your controller has:
 * 
 * @RequestMapping("/api/first-aid")
 * 
 * 
 * This means all endpoints inside this controller start with:
 * 
 * http://localhost:8081/api/first-aid
 */

/*
 * package com.example.project.controller;
 * 
 * import com.example.project.entity.PlayerProfile1;
 * import com.example.project.service.PlayerProfileService1;
 * 
 * import org.springframework.http.HttpStatus;
 * import org.springframework.http.MediaType;
 * import org.springframework.http.ResponseEntity;
 * import org.springframework.web.bind.annotation.*;
 * import org.springframework.web.multipart.MultipartFile;
 * 
 * import java.time.LocalDate;
 * import java.util.List;
 * import java.util.Map;
 * 
 * @RestController
 * 
 * @RequestMapping("/api/player-profiles1")
 * 
 * @CrossOrigin(origins = "http://localhost:5174")
 * public class PlayerProfileController1 {
 * 
 * private final PlayerProfileService1 playerProfileService1;
 * 
 * public PlayerProfileController1(PlayerProfileService1 playerProfileService1)
 * {
 * this.playerProfileService1 = playerProfileService1;
 * }
 * 
 * @PostMapping(value = "/applications", consumes =
 * MediaType.MULTIPART_FORM_DATA_VALUE)
 * public ResponseEntity<?> createApplication(
 * 
 * @RequestParam("fullName") String fullName,
 * 
 * @RequestParam("emailAddress") String emailAddress,
 * 
 * @RequestParam("teamName") String teamName,
 * 
 * @RequestParam("uploadedAmount") Double uploadedAmount,
 * 
 * @RequestParam("date") String date,
 * 
 * @RequestParam("cname") String cname,
 * 
 * @RequestParam("vname") String vname,
 * 
 * @RequestParam(value = "paymentReceipt", required = false) MultipartFile
 * paymentReceipt) {
 * 
 * try {
 * System.out.println("========== TOURNAMENT APPLICATION REQUEST ==========");
 * System.out.println("Full Name: " + fullName);
 * System.out.println("Email Address: " + emailAddress);
 * System.out.println("Team Name: " + teamName);
 * 
 * if (paymentReceipt != null) {
 * System.out.println(
 * "File: " +
 * paymentReceipt.getOriginalFilename());
 * 
 * System.out.println(
 * "File size: " +
 * paymentReceipt.getSize());
 * }
 * 
 * PlayerProfile1 profile = new PlayerProfile1();
 * 
 * profile.setFullName(fullName);
 * profile.setEmailAddress(emailAddress);
 * profile.setTeamName(teamName);
 * profile.setUploadedAmount(uploadedAmount);
 * profile.setDate(LocalDate.parse(date));
 * profile.setCname(cname);
 * profile.setVname(vname);
 * 
 * if (paymentReceipt != null && !paymentReceipt.isEmpty()) {
 * profile.setPaymentReceipt(
 * paymentReceipt.getOriginalFilename());
 * }
 * 
 * PlayerProfile1 saved = playerProfileService1.createPlayerProfile(profile);
 * 
 * return ResponseEntity.status(HttpStatus.CREATED).body(
 * Map.of(
 * "message",
 * "Tournament application submitted successfully",
 * "applicationId",
 * saved.getId()));
 * 
 * } catch (IllegalArgumentException e) {
 * 
 * return ResponseEntity.badRequest().body(
 * Map.of("message", e.getMessage()));
 * 
 * } catch (Exception e) {
 * 
 * e.printStackTrace();
 * 
 * return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(
 * Map.of("message", "Unable to submit tournament application"));
 * }
 * }
 * 
 * // GET: Retrieve all tournament applications and we import list function work
 * with
 * // fetching process
 * 
 * @GetMapping("/applications")
 * public ResponseEntity<List<PlayerProfile1>> getAllApplications() {
 * 
 * List<PlayerProfile1> applications =
 * playerProfileService1.getAllPlayerProfiles();
 * 
 * return ResponseEntity.ok(applications);
 * }
 * }
 * 
 * /*
 * Your controller has:
 *
 * @RequestMapping("/api/player-profiles1")
 *
 * This means all endpoints inside this controller start with:
 *
 * http://localhost:8081/api/player-profiles1
 */
