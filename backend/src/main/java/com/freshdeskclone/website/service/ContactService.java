package com.freshdeskclone.website.service;

import com.freshdeskclone.website.entity.Contact;
import com.freshdeskclone.website.exception.ResourceNotFoundException;
import com.freshdeskclone.website.repository.ContactRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ContactService {

    private final ContactRepository repository;

    public Contact create(Contact contact) {
        return repository.save(contact);
    }

    public Page<Contact> getAll(Pageable pageable) {
        return repository.findAll(pageable);
    }

    public Contact getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Contact not found"));
    }

    public Contact update(Long id, Contact updated) {
        Contact contact = getById(id);
        contact.setName(updated.getName());
        contact.setEmail(updated.getEmail());
        contact.setPhone(updated.getPhone());
        contact.setCompany(updated.getCompany());
        return repository.save(contact);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }

    public List<Contact> search(String name) {
        return repository.findByNameContainingIgnoreCase(name);
    }
}