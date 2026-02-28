package com.freshdeskclone.website.controller;

import com.freshdeskclone.website.dto.TicketRequestDTO;
import com.freshdeskclone.website.entity.Ticket;
import com.freshdeskclone.website.entity.TicketStatus;
import com.freshdeskclone.website.service.TicketService;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/tickets")
@RequiredArgsConstructor
@CrossOrigin("*")
public class TicketController {

    private final TicketService service;

    // CREATE
    @PostMapping
    public Ticket create(@RequestBody @Valid TicketRequestDTO dto) {
        return service.create(dto);
    }

    // GET ALL with Pagination + Filter + Search
    @GetMapping
    public Page<Ticket> getAll(
            @RequestParam(required = false) TicketStatus status,
            @RequestParam(required = false) String search,
            Pageable pageable
    ) {
        return service.getAll(status, search, pageable);
    }

    // GET BY ID
    @GetMapping("/{id}")
    public Ticket getById(@PathVariable Long id) {
        return service.getById(id);
    }

    // UPDATE
    @PutMapping("/{id}")
    public Ticket update(@PathVariable Long id,
                         @RequestBody @Valid TicketRequestDTO dto) {
        return service.update(id, dto);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}