package com.orangeglobaltech.website.service;
import java.util.List;
import org.springframework.stereotype.Service;
import com.orangeglobaltech.website.entity.Contact;
import com.orangeglobaltech.website.repository.ContactRepository;
@Service
public class ContactService {
    private final ContactRepository repository;
    public ContactService(ContactRepository repository){this.repository=repository;}
    public Contact save(Contact contact){return repository.save(contact);}
    public List<Contact> findAll(){return repository.findAll();}
    public void delete(Long id){repository.deleteById(id);}
}
