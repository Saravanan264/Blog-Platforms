package com.blog.service;

import com.blog.entity.*;
import com.blog.exception.ResourceNotFoundException;
import com.blog.repository.*;
import org.springframework.stereotype.Service;

/**
 * Service handling like/unlike toggle functionality.
 */
@Service
public class LikeService {

    private final LikeRepository likeRepository;
    private final BlogPostRepository blogPostRepository;
    private final UserRepository userRepository;

    public LikeService(LikeRepository likeRepository,
                       BlogPostRepository blogPostRepository,
                       UserRepository userRepository) {
        this.likeRepository = likeRepository;
        this.blogPostRepository = blogPostRepository;
        this.userRepository = userRepository;
    }

    /**
     * Toggle like/unlike on a blog post.
     * Returns true if liked, false if unliked.
     */
    public boolean toggleLike(Long blogPostId, String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        BlogPost blogPost = blogPostRepository.findById(blogPostId)
                .orElseThrow(() -> new ResourceNotFoundException("Blog post not found"));

        // Check if already liked
        var existingLike = likeRepository.findByUserAndBlogPost(user, blogPost);

        if (existingLike.isPresent()) {
            // Unlike
            likeRepository.delete(existingLike.get());
            return false;
        } else {
            // Like
            Like like = Like.builder()
                    .user(user)
                    .blogPost(blogPost)
                    .build();
            likeRepository.save(like);
            return true;
        }
    }

    /**
     * Get like count for a blog post.
     */
    public long getLikeCount(Long blogPostId) {
        BlogPost blogPost = blogPostRepository.findById(blogPostId)
                .orElseThrow(() -> new ResourceNotFoundException("Blog post not found"));
        return likeRepository.countByBlogPost(blogPost);
    }
}
