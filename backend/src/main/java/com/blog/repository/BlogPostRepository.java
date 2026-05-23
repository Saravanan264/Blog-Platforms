package com.blog.repository;

import com.blog.entity.BlogPost;
import com.blog.entity.Category;
import com.blog.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository for BlogPost entity operations with search and filtering.
 */
@Repository
public interface BlogPostRepository extends JpaRepository<BlogPost, Long> {

    // Find posts by author
    Page<BlogPost> findByAuthor(User author, Pageable pageable);
    List<BlogPost> findByAuthor(User author);

    // Find posts by category
    Page<BlogPost> findByCategory(Category category, Pageable pageable);

    // Search posts by title or content
    @Query("SELECT b FROM BlogPost b WHERE LOWER(b.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(b.content) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    Page<BlogPost> searchByKeyword(@Param("keyword") String keyword, Pageable pageable);

    // Search + filter by category
    @Query("SELECT b FROM BlogPost b WHERE b.category.id = :categoryId AND (LOWER(b.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(b.content) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    Page<BlogPost> searchByKeywordAndCategory(@Param("keyword") String keyword, @Param("categoryId") Long categoryId, Pageable pageable);

    // Trending posts (most liked)
    @Query("SELECT b FROM BlogPost b LEFT JOIN b.likes l GROUP BY b ORDER BY COUNT(l) DESC")
    List<BlogPost> findTrendingPosts(Pageable pageable);

    // Count posts by author
    long countByAuthor(User author);
}
