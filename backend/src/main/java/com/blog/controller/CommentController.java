package com.blog.controller;

import com.blog.dto.request.CommentRequest;
import com.blog.dto.response.ApiResponse;
import com.blog.dto.response.CommentResponse;
import com.blog.service.CommentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/comments")
public class CommentController {

    private final CommentService commentService;

    public CommentController(CommentService commentService) {
        this.commentService = commentService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<CommentResponse>> createComment(
            @Valid @RequestBody CommentRequest request,
            Authentication authentication) {
        
        CommentResponse comment = commentService.createComment(request, authentication.getName());
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Comment added successfully", comment));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteComment(
            @PathVariable Long id,
            Authentication authentication) {
        
        commentService.deleteComment(id, authentication.getName());
        return ResponseEntity.ok(ApiResponse.success("Comment deleted successfully", null));
    }
    
    @GetMapping("/blog/{blogId}")
    public ResponseEntity<ApiResponse<List<CommentResponse>>> getCommentsByBlog(
            @PathVariable Long blogId) {
        List<CommentResponse> comments = commentService.getCommentsByBlog(blogId);
        return ResponseEntity.ok(ApiResponse.success(comments));
    }
}
