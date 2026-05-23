package com.blog.service;

import com.blog.dto.request.CommentRequest;
import com.blog.dto.response.CommentResponse;
import com.blog.entity.*;
import com.blog.exception.ResourceNotFoundException;
import com.blog.exception.UnauthorizedException;
import com.blog.repository.*;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Service handling comment creation and deletion.
 */
@Service
public class CommentService {

    private final CommentRepository commentRepository;
    private final BlogPostRepository blogPostRepository;
    private final UserRepository userRepository;

    public CommentService(CommentRepository commentRepository,
                          BlogPostRepository blogPostRepository,
                          UserRepository userRepository) {
        this.commentRepository = commentRepository;
        this.blogPostRepository = blogPostRepository;
        this.userRepository = userRepository;
    }

    /**
     * Create a new comment on a blog post.
     */
    public CommentResponse createComment(CommentRequest request, String email) {
        User author = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        BlogPost blogPost = blogPostRepository.findById(request.getBlogPostId())
                .orElseThrow(() -> new ResourceNotFoundException("Blog post not found"));

        Comment comment = Comment.builder()
                .content(request.getContent())
                .author(author)
                .blogPost(blogPost)
                .build();

        comment = commentRepository.save(comment);

        return CommentResponse.builder()
                .id(comment.getId())
                .content(comment.getContent())
                .createdAt(comment.getCreatedAt())
                .authorId(author.getId())
                .authorName(author.getFullName())
                .authorAvatar(author.getAvatar())
                .build();
    }

    /**
     * Delete a comment (only the comment author can delete).
     */
    public void deleteComment(Long commentId, String email) {
        Comment comment = commentRepository.findById(commentId)
                .orElseThrow(() -> new ResourceNotFoundException("Comment not found"));

        if (!comment.getAuthor().getEmail().equals(email)) {
            throw new UnauthorizedException("You can only delete your own comments");
        }

        commentRepository.delete(comment);
    }

    /**
     * Get all comments for a blog post.
     */
    public List<CommentResponse> getCommentsByBlog(Long blogPostId) {
        BlogPost blogPost = blogPostRepository.findById(blogPostId)
                .orElseThrow(() -> new ResourceNotFoundException("Blog post not found"));

        return commentRepository.findByBlogPostOrderByCreatedAtDesc(blogPost).stream()
                .map(comment -> CommentResponse.builder()
                        .id(comment.getId())
                        .content(comment.getContent())
                        .createdAt(comment.getCreatedAt())
                        .authorId(comment.getAuthor().getId())
                        .authorName(comment.getAuthor().getFullName())
                        .authorAvatar(comment.getAuthor().getAvatar())
                        .build())
                .collect(Collectors.toList());
    }
}
