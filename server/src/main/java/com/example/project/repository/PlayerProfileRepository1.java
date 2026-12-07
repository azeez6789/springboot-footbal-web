package com.example.project.repository;

/// this for jpa repositry 
import org.springframework.data.jpa.repository.JpaRepository;
// define the entity class for player profile
import com.example.project.entity.PlayerProfile1;

/*this code for fetching  from datbase first aid form data */
public interface PlayerProfileRepository1

                extends JpaRepository<PlayerProfile1, Long> {

}
