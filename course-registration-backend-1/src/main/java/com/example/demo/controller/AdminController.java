package com.example.demo.controller;

import com.example.demo.entity.Admin;
import com.example.demo.entity.Course;
import com.example.demo.entity.Registration;
import com.example.demo.repository.AdminRepository;
import com.example.demo.repository.CourseRepository;
import com.example.demo.repository.RegistrationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {
    RequestMethod.GET, RequestMethod.POST,
    RequestMethod.PUT, RequestMethod.DELETE,
    RequestMethod.OPTIONS
})
public class AdminController {

    @Autowired
    private AdminRepository adminRepo;

    @Autowired
    private CourseRepository courseRepo;

    @Autowired
    private RegistrationRepository registrationRepo;

    // ── REGISTER ──────────────────────────────────────────────
    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody Admin admin) {
        if (admin.getEmail() == null || admin.getEmail().isEmpty())
            return ResponseEntity.badRequest().body("Email is required");
        if (admin.getPassword() == null || admin.getPassword().isEmpty())
            return ResponseEntity.badRequest().body("Password is required");
        if (admin.getUsername() == null || admin.getUsername().isEmpty())
            return ResponseEntity.badRequest().body("Username is required");

        Admin existing = adminRepo.findByEmail(admin.getEmail());
        if (existing != null)
            return ResponseEntity.badRequest().body("Email already registered");

        adminRepo.save(admin);
        return ResponseEntity.ok("Registration Successful!");
    }

    // ── LOGIN ─────────────────────────────────────────────────
    @PostMapping("/login")
    public ResponseEntity<Object> login(@RequestBody Admin admin) {
        Admin found = adminRepo.findByEmail(admin.getEmail());
        if (found != null && found.getPassword().equals(admin.getPassword())) {
            return ResponseEntity.ok(found);
        }
        return ResponseEntity.status(401).body("Invalid credentials");
    }

    // ── COURSES ───────────────────────────────────────────────
    @GetMapping("/courses")
    public ResponseEntity<List<Course>> getAllCourses() {
        return ResponseEntity.ok(courseRepo.findAll());
    }

    @PostMapping("/courses")
    public ResponseEntity<Course> addCourse(@RequestBody Course course) {
        return ResponseEntity.ok(courseRepo.save(course));
    }

    @PutMapping("/courses/{id}")
    public ResponseEntity<Course> updateCourse(@PathVariable Long id, @RequestBody Course updated) {
        Course course = courseRepo.findById(id)
            .orElseThrow(() -> new RuntimeException("Course not found"));
        course.setName(updated.getName());
        course.setDepartment(updated.getDepartment());
        course.setAvailableSeats(updated.getAvailableSeats());
        course.setDescription(updated.getDescription());
        return ResponseEntity.ok(courseRepo.save(course));
    }

    @DeleteMapping("/courses/{id}")
    public ResponseEntity<String> deleteCourse(@PathVariable Long id) {
        courseRepo.deleteById(id);
        return ResponseEntity.ok("Course deleted");
    }

    // ── REGISTRATIONS ─────────────────────────────────────────
    @GetMapping("/registrations")
    public ResponseEntity<List<Registration>> getAllRegistrations() {
        return ResponseEntity.ok(registrationRepo.findAll());
    }
}
