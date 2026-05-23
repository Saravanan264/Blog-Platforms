package com.blog.controller;

import com.blog.dto.request.BlogRequest;
import com.blog.dto.response.ApiResponse;
import com.blog.dto.response.BlogResponse;
import com.blog.service.BlogService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/blogs")
public class BlogController {

    private final BlogService blogService;

    public BlogController(BlogService blogService) {
        this.blogService = blogService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<Page<BlogResponse>>> getAllBlogs(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) Long categoryId,
            Authentication authentication) {
        
        String email = authentication != null ? authentication.getName() : null;
        Page<BlogResponse> blogs = blogService.getAllBlogs(page, size, search, categoryId, email);
        return ResponseEntity.ok(ApiResponse.success(blogs));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<BlogResponse>> getBlogById(
            @PathVariable Long id,
            Authentication authentication) {
        
        String email = authentication != null ? authentication.getName() : null;
        BlogResponse blog = blogService.getBlogById(id, email);
        return ResponseEntity.ok(ApiResponse.success(blog));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<BlogResponse>> createBlog(
            @Valid @RequestBody BlogRequest request,
            Authentication authentication) {
        
        BlogResponse blog = blogService.createBlog(request, authentication.getName());
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Blog post created successfully", blog));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<BlogResponse>> updateBlog(
            @PathVariable Long id,
            @Valid @RequestBody BlogRequest request,
            Authentication authentication) {
        
        BlogResponse blog = blogService.updateBlog(id, request, authentication.getName());
        return ResponseEntity.ok(ApiResponse.success("Blog post updated successfully", blog));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteBlog(
            @PathVariable Long id,
            Authentication authentication) {
        
        blogService.deleteBlog(id, authentication.getName());
        return ResponseEntity.ok(ApiResponse.success("Blog post deleted successfully", null));
    }

    @GetMapping("/trending")
    public ResponseEntity<ApiResponse<List<BlogResponse>>> getTrendingBlogs(
            Authentication authentication) {
        
        String email = authentication != null ? authentication.getName() : null;
        List<BlogResponse> blogs = blogService.getTrendingBlogs(email);
        return ResponseEntity.ok(ApiResponse.success(blogs));
    }
}
