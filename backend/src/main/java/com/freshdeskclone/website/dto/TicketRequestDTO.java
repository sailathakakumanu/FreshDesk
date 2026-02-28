package com.freshdeskclone.website.dto;

import com.freshdeskclone.website.entity.TicketPriority;
import com.freshdeskclone.website.entity.TicketStatus;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class TicketRequestDTO {

    @NotBlank
    private String title;

    private String description;
    
    @NotNull
    private TicketStatus status;

    @NotNull
    private TicketPriority priority;

    @NotNull
    private Long contactId;
}