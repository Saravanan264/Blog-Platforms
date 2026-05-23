package com.blog.dto.response;

import lombok.*;

import java.time.LocalDateTime;

/**
 * DTO for user profile responses.
 */
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class UserResponse {
    private Long id;
    private String fullName;
    private String email;
    private String avatar;
    private String bio;
    private String role;
    private LocalDateTime createdAt;
    private long totalPosts;
    private long totalComments;
    private long totalLikes;
}
