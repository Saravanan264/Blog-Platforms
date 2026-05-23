package com.blog.controller;

import com.blog.dto.response.ApiResponse;
import com.blog.entity.Category;
import com.blog.repository.CategoryRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
public class CategoryController {

    private final CategoryRepository categoryRepository;

    public CategoryController(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Category>>> getAllCategories() {
        List<Category> categories = categoryRepository.findAll();
        // Nullify the posts list to avoid huge JSON responses
        categories.forEach(c -> c.setPosts(null));
        return ResponseEntity.ok(ApiResponse.success(categories));
    }
}
