package com.example.demo.controller;

import com.example.demo.entity.Student;
import com.example.demo.service.StudentService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/student")
public class StudentController {

    @Autowired
    private StudentService service;

    @PostMapping("/register")
    public String register(@RequestBody Student student) {
        return service.register(student);
    }

    @PostMapping("/login")
    public Object login(@RequestBody Student student) {
        Student s = service.login(student.getEmail(), student.getPassword());

        if (s != null) {
            return s;
        }
        return "Invalid Email or Password";
    }
}
