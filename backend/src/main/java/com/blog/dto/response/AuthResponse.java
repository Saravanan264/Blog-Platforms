package com.blog.dto.response;

import lombok.*;

/**
 * DTO for authentication responses containing JWT token.
 */
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class AuthResponse {
    private String token;
    private String type = "Bearer";
    private Long id;
    private String fullName;
    private String email;
    private String avatar;
    private String role;
}
