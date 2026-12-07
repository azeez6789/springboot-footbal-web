package com.example.project.entity;

import java.time.LocalDate;

import java.time.LocalDateTime;

// this is  for table name section 
// this is for easy way otherwise you want import induvidually for   id  , generated value 
import jakarta.persistence.*;

@Entity
@Table(name = "Apply-form")
public class PlayerProfile1 {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fullName;
    private String emailAddress;
    private String teamName;
    private Double uploadedAmount;
    private LocalDate date;
    private String cname;
    private String vname;
    private String paymentReceipt;

    // Automatically records the date and time when a new record is first saved in
    // the database.
    private LocalDateTime submittedAt;

    public PlayerProfile1() {
    }

    // @PrePersist is a JPA lifecycle annotation used to automatically execute a
    // method before a new record is saved (inserted) into the database for the
    // first time.
    // PrePersist = Before saving a new record.
    // PreUpdate = Before updating an existing record.

    @PrePersist
    // submittedAt is a field that stores the date and time when a new record is
    // first saved in the database. The onCreate() method is annotated with
    // @PrePersist, which means it will be automatically called before the record is
    // inserted into the database. Inside this method, we set submittedAt to the
    // current date and time using LocalDateTime.now(). This ensures that every new
    // record has a timestamp indicating when it was created.
    public void onCreate() {
        submittedAt = LocalDateTime.now();
    }

    /*
     * GET
     * Used to retrieve (read) the value of id.
     * Returns the current ID.
     * Does not change the value.
     */

    public Long getId() {
        return id;
    }

    /*
     * SETTER
     * Used to assign or update the value of id.
     * Accepts a new ID as a parameter.
     * this.id refers to the class variable.
     * id refers to the method parameter
     */

    public void setId(Long id) {
        this.id = id;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmailAddress() {
        return emailAddress;
    }

    public void setEmailAddress(String emailAddress) {
        this.emailAddress = emailAddress;
    }

    public String getTeamName() {
        return teamName;
    }

    public void setTeamName(String teamName) {
        this.teamName = teamName;
    }

    public Double getUploadedAmount() {
        return uploadedAmount;
    }

    public void setUploadedAmount(Double uploadedAmount) {
        this.uploadedAmount = uploadedAmount;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public String getCname() {
        return cname;
    }

    public void setCname(String cname) {
        this.cname = cname;
    }

    public String getVname() {
        return vname;
    }

    public void setVname(String vname) {
        this.vname = vname;
    }

    public String getPaymentReceipt() {
        return paymentReceipt;
    }

    public void setPaymentReceipt(String paymentReceipt) {
        this.paymentReceipt = paymentReceipt;
    }

    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }

    public void setSubmittedAt(LocalDateTime submittedAt) {
        this.submittedAt = submittedAt;
    }

}
