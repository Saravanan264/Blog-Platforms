package com.blog.repository;

import com.blog.entity.BlogPost;
import com.blog.entity.Like;
import com.blog.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository for Like entity operations.
 */
@Repository
public interface LikeRepository extends JpaRepository<Like, Long> {
    Optional<Like> findByUserAndBlogPost(User user, BlogPost blogPost);
    boolean existsByUserAndBlogPost(User user, BlogPost blogPost);
    long countByBlogPost(BlogPost blogPost);
    long countByUser(User user);
}
