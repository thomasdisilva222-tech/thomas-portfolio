
package com.example;

import com.example.Contact;
import com.example.ContactRepository;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = {"http://localhost:5173", "${app.cors.frontend-url:http://localhost:5173}"})
public class ContactController {

    private final ContactRepository contactRepository;

    public ContactController(ContactRepository contactRepository) {
        this.contactRepository = contactRepository;
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> saveContact(
            @RequestBody Contact contact) {

        if (contact.getName() == null || contact.getName().isBlank()
                || contact.getEmail() == null || contact.getEmail().isBlank()
                || contact.getSubject() == null || contact.getSubject().isBlank()
                || contact.getMessage() == null || contact.getMessage().isBlank()) {

            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Please fill in all fields."));
        }

        contactRepository.save(contact);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("message", "Message sent successfully!"));
    }
}
