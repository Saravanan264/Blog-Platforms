package com.blog.controller;

import com.blog.dto.response.ApiResponse;
import com.blog.dto.response.BlogResponse;
import com.blog.dto.response.UserResponse;
import com.blog.service.BlogService;
import com.blog.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;
    private final BlogService blogService;

    public UserController(UserService userService, BlogService blogService) {
        this.userService = userService;
        this.blogService = blogService;
    }

    @GetMapping("/profile")
    public ResponseEntity<ApiResponse<UserResponse>> getProfile(Authentication authentication) {
        UserResponse profile = userService.getUserProfile(authentication.getName());
        return ResponseEntity.ok(ApiResponse.success(profile));
    }
    
    @GetMapping("/blogs")
    public ResponseEntity<ApiResponse<List<BlogResponse>>> getMyBlogs(Authentication authentication) {
        List<BlogResponse> blogs = blogService.getBlogsByUser(authentication.getName());
        return ResponseEntity.ok(ApiResponse.success(blogs));
    }
}
