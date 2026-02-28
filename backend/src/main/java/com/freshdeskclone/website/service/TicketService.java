package com.freshdeskclone.website.service;

import com.freshdeskclone.website.dto.TicketRequestDTO;
import com.freshdeskclone.website.entity.Contact;
import com.freshdeskclone.website.entity.Ticket;
import com.freshdeskclone.website.entity.TicketStatus;
import com.freshdeskclone.website.exception.ResourceNotFoundException;
import com.freshdeskclone.website.repository.ContactRepository;
import com.freshdeskclone.website.repository.TicketRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

@Service
@RequiredArgsConstructor
public class TicketService {

    private final ContactRepository contactRepository;
    private final TicketRepository repository;

    // CREATE
    public Ticket create(TicketRequestDTO dto) {

        Contact contact = contactRepository.findById(dto.getContactId())
                .orElseThrow(() -> new ResourceNotFoundException("Contact not found"));

        Ticket ticket = new Ticket();
        ticket.setTitle(dto.getTitle());
        ticket.setDescription(dto.getDescription());
        ticket.setStatus(dto.getStatus());
        ticket.setPriority(dto.getPriority());
        ticket.setContact(contact);

        return repository.save(ticket);
    }

    // GET ALL with Pagination + Filter + Search
    public Page<Ticket> getAll(
            TicketStatus status,
            String search,
            Pageable pageable
    ) {

        if (status != null && search != null && !search.isEmpty()) {
            return repository.findByStatusAndTitleContainingIgnoreCase(status, search, pageable);
        }

        if (status != null) {
            return repository.findByStatus(status, pageable);
        }

        if (search != null && !search.isEmpty()) {
            return repository.findByTitleContainingIgnoreCase(search, pageable);
        }

        return repository.findAll(pageable);
    }

    // GET BY ID
    public Ticket getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket not found"));
    }

    // UPDATE
    public Ticket update(Long id, TicketRequestDTO dto) {

        Ticket ticket = getById(id);

        ticket.setTitle(dto.getTitle());
        ticket.setDescription(dto.getDescription());
        ticket.setStatus(dto.getStatus());
        ticket.setPriority(dto.getPriority());

        // Optional: allow contact change during update
        if (dto.getContactId() != null) {
            Contact contact = contactRepository.findById(dto.getContactId())
                    .orElseThrow(() -> new ResourceNotFoundException("Contact not found"));
            ticket.setContact(contact);
        }

        return repository.save(ticket);
    }

    // DELETE
    public void delete(Long id) {
        Ticket ticket = getById(id);
        repository.delete(ticket);
    }
}