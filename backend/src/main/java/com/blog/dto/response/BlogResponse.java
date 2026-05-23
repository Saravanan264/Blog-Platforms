package com.blog.dto.response;

import lombok.*;

import java.time.LocalDateTime;
import java.util.List;

/**
 * DTO for blog post responses.
 */
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class BlogResponse {
    private Long id;
    private String title;
    private String content;
    private String excerpt;
    private String imageUrl;
    private Integer readingTime;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // Author info
    private Long authorId;
    private String authorName;
    private String authorAvatar;

    // Category info
    private Long categoryId;
    private String categoryName;

    // Engagement stats
    private long likeCount;
    private long commentCount;
    private boolean likedByCurrentUser;

    // Comments (only for detail view)
    private List<CommentResponse> comments;
}
