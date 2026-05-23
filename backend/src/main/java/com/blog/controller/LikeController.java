package com.blog.controller;

import com.blog.dto.response.ApiResponse;
import com.blog.service.LikeService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/likes")
public class LikeController {

    private final LikeService likeService;

    public LikeController(LikeService likeService) {
        this.likeService = likeService;
    }

    @PostMapping("/{blogId}")
    public ResponseEntity<ApiResponse<Map<String, Boolean>>> toggleLike(
            @PathVariable Long blogId,
            Authentication authentication) {
        
        boolean liked = likeService.toggleLike(blogId, authentication.getName());
        String message = liked ? "Post liked successfully" : "Post unliked successfully";
        return ResponseEntity.ok(ApiResponse.success(message, Map.of("liked", liked)));
    }
}
