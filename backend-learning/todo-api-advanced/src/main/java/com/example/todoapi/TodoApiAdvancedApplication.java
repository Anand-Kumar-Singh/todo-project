package com.example.todoapi;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(scanBasePackages = "com.example.todoapi")
public class TodoApiAdvancedApplication {
    public static void main(String[] args) {
        SpringApplication.run(TodoApiAdvancedApplication.class, args);
        System.out.println("🚀 Todo API Advanced is running on http://localhost:8081");
        System.out.println("📝 Advanced API Endpoints:");
        System.out.println("   GET    http://localhost:8081/api/todos?page=0&size=10");
        System.out.println("   GET    http://localhost:8081/api/todos?search=keyword");
        System.out.println("   GET    http://localhost:8081/api/todos?completed=true");
        System.out.println("   GET    http://localhost:8081/api/todos?sortBy=title&sortDir=asc");
        System.out.println("   POST   http://localhost:8081/api/todos");
        System.out.println("   GET    http://localhost:8081/api/todos/{id}");
        System.out.println("   PUT    http://localhost:8081/api/todos/{id}");
        System.out.println("   DELETE http://localhost:8081/api/todos/{id}");
    }
}

