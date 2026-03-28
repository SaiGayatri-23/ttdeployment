package com.example.demo.service;

import com.example.demo.entity.Course;
import com.example.demo.entity.Registration;
import com.example.demo.repository.CourseRepository;
import com.example.demo.repository.RegistrationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CourseService {

    @Autowired
    private CourseRepository repo;

    @Autowired
    private RegistrationRepository regRepo;

    public List<Course> getCourses() {
        return repo.findAll();
    }

    public Course getCourseById(Long id) {
        return repo.findById(id)
            .orElseThrow(() -> new RuntimeException("Course not found"));
    }

    public String registerCourse(Registration r) {
        Course course = repo.findById(r.getCourseId()).orElse(null);

        if (course == null) {
            return "Course not found";
        }

        if (course.getAvailableSeats() <= 0) {
            return "No seats available";
        }

        // ✅ DECREASE SEATS BY 1
        course.setAvailableSeats(course.getAvailableSeats() - 1);
        repo.save(course);

        // ✅ SAVE REGISTRATION
        regRepo.save(r);

        return "Registration Successful";
    }
}