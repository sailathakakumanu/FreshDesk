package com.freshdeskclone.website.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Data
public class Contact {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;
    private String phone;
    private String company;

    private LocalDateTime createdAt;

    @OneToMany(mappedBy = "contact")
    @JsonIgnore
    private List<Ticket> tickets;

    @PrePersist
    public void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
}