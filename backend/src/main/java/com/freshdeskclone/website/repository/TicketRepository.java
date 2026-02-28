package com.freshdeskclone.website.repository;

import com.freshdeskclone.website.entity.Ticket;
import com.freshdeskclone.website.entity.TicketStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
public interface TicketRepository extends JpaRepository<Ticket, Long> {


Page<Ticket> findByStatus(TicketStatus status, Pageable pageable);

Page<Ticket> findByTitleContainingIgnoreCase(String title, Pageable pageable);

Page<Ticket> findByStatusAndTitleContainingIgnoreCase(
        TicketStatus status,
        String title,
        Pageable pageable
);
}