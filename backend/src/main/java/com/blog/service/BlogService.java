package com.blog.service;

import com.blog.dto.request.BlogRequest;
import com.blog.dto.response.BlogResponse;
import com.blog.dto.response.CommentResponse;
import com.blog.entity.*;
import com.blog.exception.ResourceNotFoundException;
import com.blog.exception.UnauthorizedException;
import com.blog.repository.*;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Service handling blog post CRUD, search, and filtering operations.
 */
@Service
public class BlogService {

    private final BlogPostRepository blogPostRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final LikeRepository likeRepository;
    private final CommentRepository commentRepository;

    public BlogService(BlogPostRepository blogPostRepository,
                       UserRepository userRepository,
                       CategoryRepository categoryRepository,
                       LikeRepository likeRepository,
                       CommentRepository commentRepository) {
        this.blogPostRepository = blogPostRepository;
        this.userRepository = userRepository;
        this.categoryRepository = categoryRepository;
        this.likeRepository = likeRepository;
        this.commentRepository = commentRepository;
    }

    /**
     * Get all blog posts with pagination, search, and category filter.
     */
    public Page<BlogResponse> getAllBlogs(int page, int size, String search, Long categoryId, String userEmail) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        Page<BlogPost> blogPage;

        if (search != null && !search.trim().isEmpty() && categoryId != null) {
            blogPage = blogPostRepository.searchByKeywordAndCategory(search, categoryId, pageable);
        } else if (search != null && !search.trim().isEmpty()) {
            blogPage = blogPostRepository.searchByKeyword(search, pageable);
        } else if (categoryId != null) {
            Category category = categoryRepository.findById(categoryId)
                    .orElseThrow(() -> new ResourceNotFoundException("Category not found"));
            blogPage = blogPostRepository.findByCategory(category, pageable);
        } else {
            blogPage = blogPostRepository.findAll(pageable);
        }

        return blogPage.map(post -> mapToResponse(post, userEmail, false));
    }

    /**
     * Get a single blog post by ID with comments.
     */
    public BlogResponse getBlogById(Long id, String userEmail) {
        BlogPost post = blogPostRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Blog post not found with id: " + id));
        return mapToResponse(post, userEmail, true);
    }

    /**
     * Create a new blog post.
     */
    public BlogResponse createBlog(BlogRequest request, String email) {
        User author = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        BlogPost post = BlogPost.builder()
                .title(request.getTitle())
                .content(request.getContent())
                .excerpt(generateExcerpt(request.getContent()))
                .imageUrl(request.getImageUrl())
                .readingTime(calculateReadingTime(request.getContent()))
                .author(author)
                .build();

        // Set category if provided
        if (request.getCategoryId() != null) {
            Category category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category not found"));
            post.setCategory(category);
        }

        post = blogPostRepository.save(post);
        return mapToResponse(post, email, false);
    }

    /**
     * Update an existing blog post (only the owner can update).
     */
    public BlogResponse updateBlog(Long id, BlogRequest request, String email) {
        BlogPost post = blogPostRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Blog post not found"));

        if (!post.getAuthor().getEmail().equals(email)) {
            throw new UnauthorizedException("You can only edit your own posts");
        }

        post.setTitle(request.getTitle());
        post.setContent(request.getContent());
        post.setExcerpt(generateExcerpt(request.getContent()));
        post.setImageUrl(request.getImageUrl());
        post.setReadingTime(calculateReadingTime(request.getContent()));

        if (request.getCategoryId() != null) {
            Category category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category not found"));
            post.setCategory(category);
        }

        post = blogPostRepository.save(post);
        return mapToResponse(post, email, false);
    }

    /**
     * Delete a blog post (only the owner can delete).
     */
    public void deleteBlog(Long id, String email) {
        BlogPost post = blogPostRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Blog post not found"));

        if (!post.getAuthor().getEmail().equals(email)) {
            throw new UnauthorizedException("You can only delete your own posts");
        }

        blogPostRepository.delete(post);
    }

    /**
     * Get trending blog posts (most liked).
     */
    public List<BlogResponse> getTrendingBlogs(String userEmail) {
        Pageable pageable = PageRequest.of(0, 6);
        List<BlogPost> trending = blogPostRepository.findTrendingPosts(pageable);
        return trending.stream()
                .map(post -> mapToResponse(post, userEmail, false))
                .collect(Collectors.toList());
    }

    /**
     * Get posts by a specific user.
     */
    public List<BlogResponse> getBlogsByUser(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        List<BlogPost> posts = blogPostRepository.findByAuthor(user);
        return posts.stream()
                .map(post -> mapToResponse(post, email, false))
                .collect(Collectors.toList());
    }

    // === Helper methods ===

    /**
     * Map BlogPost entity to BlogResponse DTO.
     */
    private BlogResponse mapToResponse(BlogPost post, String userEmail, boolean includeComments) {
        boolean liked = false;
        if (userEmail != null) {
            User user = userRepository.findByEmail(userEmail).orElse(null);
            if (user != null) {
                liked = likeRepository.existsByUserAndBlogPost(user, post);
            }
        }

        BlogResponse response = BlogResponse.builder()
                .id(post.getId())
                .title(post.getTitle())
                .content(post.getContent())
                .excerpt(post.getExcerpt())
                .imageUrl(post.getImageUrl())
                .readingTime(post.getReadingTime())
                .createdAt(post.getCreatedAt())
                .updatedAt(post.getUpdatedAt())
                .authorId(post.getAuthor().getId())
                .authorName(post.getAuthor().getFullName())
                .authorAvatar(post.getAuthor().getAvatar())
                .likeCount(likeRepository.countByBlogPost(post))
                .commentCount(post.getComments().size())
                .likedByCurrentUser(liked)
                .build();

        if (post.getCategory() != null) {
            response.setCategoryId(post.getCategory().getId());
            response.setCategoryName(post.getCategory().getName());
        }

        if (includeComments) {
            List<Comment> comments = commentRepository.findByBlogPostOrderByCreatedAtDesc(post);
            List<CommentResponse> commentResponses = comments.stream()
                    .map(this::mapCommentToResponse)
                    .collect(Collectors.toList());
            response.setComments(commentResponses);
        }

        return response;
    }

    private CommentResponse mapCommentToResponse(Comment comment) {
        return CommentResponse.builder()
                .id(comment.getId())
                .content(comment.getContent())
                .createdAt(comment.getCreatedAt())
                .authorId(comment.getAuthor().getId())
                .authorName(comment.getAuthor().getFullName())
                .authorAvatar(comment.getAuthor().getAvatar())
                .build();
    }

    /**
     * Calculate estimated reading time (avg 200 words/min).
     */
    private int calculateReadingTime(String content) {
        if (content == null || content.isEmpty()) return 1;
        // Strip HTML tags for word count
        String plainText = content.replaceAll("<[^>]*>", " ");
        int wordCount = plainText.trim().split("\\s+").length;
        int minutes = (int) Math.ceil((double) wordCount / 200);
        return Math.max(1, minutes);
    }

    /**
     * Generate excerpt from content (first 150 chars, strip HTML).
     */
    private String generateExcerpt(String content) {
        if (content == null || content.isEmpty()) return "";
        String plainText = content.replaceAll("<[^>]*>", " ").trim();
        if (plainText.length() <= 150) return plainText;
        return plainText.substring(0, 150) + "...";
    }
}
