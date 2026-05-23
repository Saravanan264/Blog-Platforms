package com.blog.repository;

import com.blog.entity.Comment;
import com.blog.entity.BlogPost;
import com.blog.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository for Comment entity operations.
 */
@Repository
public interface CommentRepository extends JpaRepository<Comment, Long> {
    List<Comment> findByBlogPostOrderByCreatedAtDesc(BlogPost blogPost);
    long countByAuthor(User author);
}
