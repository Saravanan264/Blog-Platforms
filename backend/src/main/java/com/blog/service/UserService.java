package com.blog.service;

import com.blog.dto.response.UserResponse;
import com.blog.entity.User;
import com.blog.exception.ResourceNotFoundException;
import com.blog.repository.*;
import org.springframework.stereotype.Service;

/**
 * Service handling user profile operations.
 */
@Service
public class UserService {

    private final UserRepository userRepository;
    private final BlogPostRepository blogPostRepository;
    private final CommentRepository commentRepository;
    private final LikeRepository likeRepository;

    public UserService(UserRepository userRepository,
                       BlogPostRepository blogPostRepository,
                       CommentRepository commentRepository,
                       LikeRepository likeRepository) {
        this.userRepository = userRepository;
        this.blogPostRepository = blogPostRepository;
        this.commentRepository = commentRepository;
        this.likeRepository = likeRepository;
    }

    /**
     * Get user profile with activity stats.
     */
    public UserResponse getUserProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        return UserResponse.builder()
                .id(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .avatar(user.getAvatar())
                .bio(user.getBio())
                .role(user.getRole())
                .createdAt(user.getCreatedAt())
                .totalPosts(blogPostRepository.countByAuthor(user))
                .totalComments(commentRepository.countByAuthor(user))
                .totalLikes(likeRepository.countByUser(user))
                .build();
    }
}
