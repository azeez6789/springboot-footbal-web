
package com.example.project.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.project.entity.PlayerProfile1;
import com.example.project.repository.PlayerProfileRepository1;

@Service
public class PlayerProfileService1 {

    @Autowired
    private PlayerProfileRepository1 repository;

    // CREATE - Save tournament application
    public PlayerProfile1 createPlayerProfile(PlayerProfile1 profile) {
        return repository.save(profile);
    }

    // READ - Get all tournament applications
    public List<PlayerProfile1> getAllPlayerProfiles() {
        return repository.findAll();
    }

    // READ - Get tournament application by ID
    public PlayerProfile1 getPlayerProfileById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Tournament application not found with id: " + id));
    }

    // UPDATE - Update tournament application
    public PlayerProfile1 updatePlayerProfile(Long id, PlayerProfile1 profileDetails) {

        PlayerProfile1 profile = repository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Tournament application not found with id: " + id));

        profile.setFullName(profileDetails.getFullName());
        profile.setEmailAddress(profileDetails.getEmailAddress());
        profile.setTeamName(profileDetails.getTeamName());
        profile.setUploadedAmount(profileDetails.getUploadedAmount());
        profile.setDate(profileDetails.getDate());
        profile.setCname(profileDetails.getCname());
        profile.setVname(profileDetails.getVname());

        if (profileDetails.getPaymentReceipt() != null) {
            profile.setPaymentReceipt(profileDetails.getPaymentReceipt());
        }

        return repository.save(profile);
    }

    // DELETE - Delete tournament application
    public void deletePlayerProfile(Long id) {

        PlayerProfile1 profile = repository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Tournament application not found with id: " + id));

        repository.delete(profile);
    }
}
