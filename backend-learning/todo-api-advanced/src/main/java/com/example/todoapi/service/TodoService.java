package com.example.todoapi.service;

import com.example.todoapi.dto.PagedResponse;
import com.example.todoapi.dto.TodoRequest;
import com.example.todoapi.dto.TodoResponse;
import com.example.todoapi.exception.TodoNotFoundException;
import com.example.todoapi.model.Todo;
import com.example.todoapi.repository.TodoRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class TodoService {
    private final TodoRepository todoRepository;

    public TodoService(TodoRepository todoRepository) {
        this.todoRepository = todoRepository;
    }

    /**
     * Get all todos with pagination, filtering, sorting, and search
     */
    public PagedResponse<TodoResponse> getAllTodos(
            int page, 
            int size, 
            String sortBy, 
            String sortDir,
            Boolean completed,
            String search) {
        
        // Validate and set defaults
        if (page < 0) page = 0;
        if (size <= 0) size = 10;
        if (size > 100) size = 100; // Max page size
        if (sortBy == null || sortBy.isEmpty()) sortBy = "createdAt";
        if (sortDir == null || sortDir.isEmpty()) sortDir = "desc";
        
        // Create Sort object
        Sort sort = sortDir.equalsIgnoreCase("asc") 
            ? Sort.by(sortBy).ascending() 
            : Sort.by(sortBy).descending();
        
        // Create Pageable
        Pageable pageable = PageRequest.of(page, size, sort);
        
        Page<Todo> todoPage;
        
        // Apply filters and search
        if (search != null && !search.trim().isEmpty()) {
            // Search with optional completion filter
            if (completed != null) {
                todoPage = todoRepository.findByCompletedAndSearch(completed, search.trim(), pageable);
            } else {
                todoPage = todoRepository.searchTodos(search.trim(), pageable);
            }
        } else if (completed != null) {
            // Filter by completion status only
            todoPage = todoRepository.findByCompleted(completed, pageable);
        } else {
            // No filters, get all
            todoPage = todoRepository.findAll(pageable);
        }
        
        // Convert to DTOs
        List<TodoResponse> content = todoPage.getContent()
                .stream()
                .map(TodoResponse::new)
                .collect(Collectors.toList());
        
        // Build response
        return new PagedResponse<>(
                content,
                todoPage.getNumber(),
                todoPage.getSize(),
                todoPage.getTotalElements(),
                todoPage.getTotalPages(),
                todoPage.isFirst(),
                todoPage.isLast()
        );
    }

    /**
     * Get todo by ID
     */
    public TodoResponse getTodoById(Long id) {
        Todo todo = todoRepository.findById(id)
                .orElseThrow(() -> new TodoNotFoundException("Todo not found with id: " + id));
        return new TodoResponse(todo);
    }

    /**
     * Create a new todo
     */
    public TodoResponse createTodo(TodoRequest request) {
        Todo todo = new Todo();
        todo.setTitle(request.getTitle());
        todo.setDescription(request.getDescription());
        todo.setCompleted(request.getCompleted() != null ? request.getCompleted() : false);
        
        Todo savedTodo = todoRepository.save(todo);
        return new TodoResponse(savedTodo);
    }

    /**
     * Update an existing todo
     */
    public TodoResponse updateTodo(Long id, TodoRequest request) {
        Todo todo = todoRepository.findById(id)
                .orElseThrow(() -> new TodoNotFoundException("Todo not found with id: " + id));
        
        if (request.getTitle() != null) {
            todo.setTitle(request.getTitle());
        }
        if (request.getDescription() != null) {
            todo.setDescription(request.getDescription());
        }
        if (request.getCompleted() != null) {
            todo.setCompleted(request.getCompleted());
        }
        
        Todo updatedTodo = todoRepository.save(todo);
        return new TodoResponse(updatedTodo);
    }

    /**
     * Delete a todo
     */
    public void deleteTodo(Long id) {
        if (!todoRepository.existsById(id)) {
            throw new TodoNotFoundException("Todo not found with id: " + id);
        }
        todoRepository.deleteById(id);
    }
}

