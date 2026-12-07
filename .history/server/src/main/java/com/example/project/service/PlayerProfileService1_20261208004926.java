package com.example.project.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.example.project.entity.PlayerProfile;
import com.example.project.repository.PlayerProfileRepository1;

@Service
public class PlayerProfileService1 {

    @Autowired
    private PlayerProfileRepository1 playerProfileRepository1;

}
