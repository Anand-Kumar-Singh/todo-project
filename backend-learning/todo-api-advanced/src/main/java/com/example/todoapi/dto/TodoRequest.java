package com.example.todoapi.dto;

import jakarta.validation.constraints.NotBlank;

public class TodoRequest {
    @NotBlank(message = "Title is required")
    private String title;
    
    private String description;
    
    private Boolean completed = false;

    // Default constructor
    public TodoRequest() {
    }

    // Constructor with parameters
    public TodoRequest(String title, String description, Boolean completed) {
        this.title = title;
        this.description = description;
        this.completed = completed;
    }

    // Getters and Setters
    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Boolean getCompleted() {
        return completed;
    }

    public void setCompleted(Boolean completed) {
        this.completed = completed;
    }
}

