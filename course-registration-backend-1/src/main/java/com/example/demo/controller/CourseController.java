package com.example.demo.controller;

import com.example.demo.entity.Course;
import com.example.demo.entity.Registration;
import com.example.demo.service.CourseService;
import com.example.demo.repository.RegistrationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/course")
@CrossOrigin(origins = "*")
public class CourseController {

    @Autowired
    private CourseService service;

    @Autowired
    private RegistrationRepository repo;

    @GetMapping("/all")
    public List<Course> getAll() {
        return service.getCourses();
    }

    @GetMapping("/{id}")
    public Course getById(@PathVariable Long id) {
        return service.getCourseById(id);
    }

    @PostMapping("/register")
    public String register(@RequestBody Registration r) {
        return service.registerCourse(r);
    }

    @GetMapping("/mycourses/{email}")
    public List<Registration> myCourses(@PathVariable String email) {
        return repo.findByEmail(email);
    }
}
