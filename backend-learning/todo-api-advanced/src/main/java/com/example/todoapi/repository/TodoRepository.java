package com.example.todoapi.repository;

import com.example.todoapi.model.Todo;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface TodoRepository extends JpaRepository<Todo, Long> {
    
    /**
     * Find todos with pagination
     */
    Page<Todo> findAll(Pageable pageable);
    
    /**
     * Find todos by completion status with pagination
     */
    Page<Todo> findByCompleted(Boolean completed, Pageable pageable);
    
    /**
     * Search todos by title or description (case-insensitive)
     */
    @Query("SELECT t FROM Todo t WHERE " +
           "LOWER(t.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(t.description) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    Page<Todo> searchTodos(@Param("keyword") String keyword, Pageable pageable);
    
    /**
     * Find todos by completion status and search keyword
     */
    @Query("SELECT t FROM Todo t WHERE " +
           "t.completed = :completed AND " +
           "(LOWER(t.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(t.description) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    Page<Todo> findByCompletedAndSearch(@Param("completed") Boolean completed, 
                                         @Param("keyword") String keyword, 
                                         Pageable pageable);
}

