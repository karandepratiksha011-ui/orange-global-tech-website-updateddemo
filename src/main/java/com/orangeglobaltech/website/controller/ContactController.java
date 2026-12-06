package com.orangeglobaltech.website.controller;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.orangeglobaltech.website.entity.Contact;
import com.orangeglobaltech.website.service.ContactService;
@RestController
public class ContactController {
    private final ContactService service;
    public ContactController(ContactService service){this.service=service;}
    @PostMapping("/api/contact")
    public ResponseEntity<?> create(@RequestBody Contact contact){
        if(blank(contact.getName()) || blank(contact.getEmail()) || blank(contact.getMessage()))
            return ResponseEntity.badRequest().body("Name, email and message are required.");
        if(!contact.getEmail().matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$"))
            return ResponseEntity.badRequest().body("Enter a valid email address.");
        return ResponseEntity.status(HttpStatus.CREATED).body(service.save(contact));
    }
    @GetMapping("/api/admin/contacts") public List<Contact> all(){return service.findAll();}
    @DeleteMapping("/api/admin/contacts/{id}") public ResponseEntity<Void> delete(@PathVariable Long id){service.delete(id);return ResponseEntity.noContent().build();}
    private boolean blank(String s){return s==null || s.trim().isEmpty();}
}
