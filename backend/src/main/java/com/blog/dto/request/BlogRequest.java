package com.blog.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;

/**
 * DTO for blog post creation/update requests.
 */
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class BlogRequest {

    @NotBlank(message = "Title is required")
    @Size(max = 200, message = "Title must not exceed 200 characters")
    private String title;

    @NotBlank(message = "Content is required")
    private String content;

    private String imageUrl;

    private Long categoryId;
}
