package com.example.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.demo.entity.Student;
import com.example.demo.repository.StudentRepository;

@Service
public class StudentService {

    @Autowired
    private StudentRepository repo;

    public String register(Student student) {
        if (repo.findByEmail(student.getEmail()) != null)
            return "Email already exists!";
        if (repo.findByUsername(student.getUsername()) != null)
            return "Username already exists!";
        try {
            repo.save(student);
            return "Registration Successful!";
        } catch (Exception e) {
            e.printStackTrace();
            return "Error while registering";
        }
    }

    // ✅ THIS WAS MISSING
    public Student login(String email, String password) {
        Student s = repo.findByEmail(email);
        if (s != null && s.getPassword().equals(password)) {
            return s;
        }
        return null;
    }
}
