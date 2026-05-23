package com.blog.dto.response;

import lombok.*;

import java.time.LocalDateTime;

/**
 * DTO for comment responses.
 */
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class CommentResponse {
    private Long id;
    private String content;
    private LocalDateTime createdAt;
    private Long authorId;
    private String authorName;
    private String authorAvatar;
}
