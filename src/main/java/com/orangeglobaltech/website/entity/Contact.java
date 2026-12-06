package com.orangeglobaltech.website.entity;

import java.time.LocalDateTime;
import jakarta.persistence.*;

@Entity @Table(name="contact_enquiries")
public class Contact {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false, length=120) private String name;
    @Column(nullable=false, length=180) private String email;
    @Column(length=40) private String company;
    @Column(length=120) private String interest;
    @Column(nullable=false, columnDefinition="TEXT") private String message;
    private LocalDateTime createdAt;
    @PrePersist void created() { createdAt = LocalDateTime.now(); }
    public Long getId(){return id;} public void setId(Long v){id=v;}
    public String getName(){return name;} public void setName(String v){name=v;}
    public String getEmail(){return email;} public void setEmail(String v){email=v;}
    public String getCompany(){return company;} public void setCompany(String v){company=v;}
    public String getInterest(){return interest;} public void setInterest(String v){interest=v;}
    public String getMessage(){return message;} public void setMessage(String v){message=v;}
    public LocalDateTime getCreatedAt(){return createdAt;}
}
