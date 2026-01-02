package com.example.todoapi.controller;

import com.example.todoapi.dto.PagedResponse;
import com.example.todoapi.dto.TodoRequest;
import com.example.todoapi.dto.TodoResponse;
import com.example.todoapi.service.TodoService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/todos")
public class TodoController {
    private final TodoService todoService;

    public TodoController(TodoService todoService) {
        this.todoService = todoService;
    }

    /**
     * Health check endpoint
     */
    @GetMapping("/health")
    public ResponseEntity<String> healthCheck() {
        return ResponseEntity.ok("Todo API is healthy!");
    }

    /**
     * GET /api/todos/{id}
     * Get a single todo by ID
     * This must come BEFORE the getAllTodos endpoint to avoid path conflicts
     */
    @GetMapping("/{id}")
    public ResponseEntity<TodoResponse> getTodoById(@PathVariable("id") Long id) {
        TodoResponse response = todoService.getTodoById(id);
        return ResponseEntity.ok(response);
    }

    /**
     * GET /api/todos
     * Get all todos with pagination, filtering, sorting, and search
     * 
     * Query Parameters:
     * - page: Page number (default: 0)
     * - size: Items per page (default: 10, max: 100)
     * - sortBy: Field to sort by (default: createdAt)
     * - sortDir: Sort direction - asc or desc (default: desc)
     * - completed: Filter by completion status (optional)
     * - search: Search keyword for title/description (optional)
     */
    @GetMapping
    public ResponseEntity<PagedResponse<TodoResponse>> getAllTodos(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String sortBy,
            @RequestParam(required = false) String sortDir,
            @RequestParam(required = false) Boolean completed,
            @RequestParam(required = false) String search) {
        
        PagedResponse<TodoResponse> response = todoService.getAllTodos(
                page, size, sortBy, sortDir, completed, search);
        return ResponseEntity.ok(response);
    }

    /**
     * POST /api/todos
     * Create a new todo
     */
    @PostMapping
    public ResponseEntity<TodoResponse> createTodo(@Valid @RequestBody TodoRequest request) {
        TodoResponse response = todoService.createTodo(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /**
     * PUT /api/todos/{id}
     * Update an existing todo
     */
    @PutMapping("/{id}")
    public ResponseEntity<TodoResponse> updateTodo(
            @PathVariable Long id,
            @Valid @RequestBody TodoRequest request) {
        TodoResponse response = todoService.updateTodo(id, request);
        return ResponseEntity.ok(response);
    }

    /**
     * DELETE /api/todos/{id}
     * Delete a todo
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTodo(@PathVariable Long id) {
        todoService.deleteTodo(id);
        return ResponseEntity.noContent().build();
    }
}

