package com.kamal.studentmentor;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(scanBasePackages = "com.kamal.studentmentor")
public class StudentmentorApplication {

    public static void main(String[] args) {
        SpringApplication.run(StudentmentorApplication.class, args);
    }
}
