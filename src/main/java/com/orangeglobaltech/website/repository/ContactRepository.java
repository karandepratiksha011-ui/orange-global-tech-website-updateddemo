package com.orangeglobaltech.website.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.orangeglobaltech.website.entity.Contact;
public interface ContactRepository extends JpaRepository<Contact, Long> {}
