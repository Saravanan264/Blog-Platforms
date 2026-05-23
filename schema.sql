-- Create Database
CREATE DATABASE IF NOT EXISTS blog_db;
USE blog_db;

-- We let Spring Boot's Hibernate `ddl-auto=update` handle the exact table schema creation.
-- The following are sample inserts to populate the database with initial data.
-- Make sure to run the Spring Boot application once before running these inserts.

-- 1. Insert Categories
INSERT IGNORE INTO categories (id, name, description) VALUES
(1, 'Technology', 'All things tech, coding, and software development'),
(2, 'Lifestyle', 'Health, fitness, and daily life'),
(3, 'Business', 'Startups, finance, and entrepreneurship'),
(4, 'Travel', 'Guides, tips, and experiences from around the world'),
(5, 'Design', 'UI/UX, graphic design, and aesthetics');

-- 2. Insert Users (Password is 'password' encoded with BCrypt)
INSERT IGNORE INTO users (id, full_name, email, password, avatar, role, created_at) VALUES
(1, 'Admin User', 'admin@blog.com', '$2a$10$8.UnVuG9HLpUsXVXwGNB/u.UvGXZqF3Wb9cQYQ.L6uY6yF7k8n1lW', 'https://ui-avatars.com/api/?name=Admin+User&background=6366f1&color=fff', 'ADMIN', NOW()),
(2, 'Jane Doe', 'jane@blog.com', '$2a$10$8.UnVuG9HLpUsXVXwGNB/u.UvGXZqF3Wb9cQYQ.L6uY6yF7k8n1lW', 'https://ui-avatars.com/api/?name=Jane+Doe&background=ec4899&color=fff', 'USER', NOW()),
(3, 'John Smith', 'john@blog.com', '$2a$10$8.UnVuG9HLpUsXVXwGNB/u.UvGXZqF3Wb9cQYQ.L6uY6yF7k8n1lW', 'https://ui-avatars.com/api/?name=John+Smith&background=10b981&color=fff', 'USER', NOW());

-- 3. Insert Blog Posts
INSERT IGNORE INTO blog_posts (id, title, content, excerpt, image_url, reading_time, author_id, category_id, created_at, updated_at) VALUES
(1, 'Getting Started with Spring Boot 3', '<p>Spring Boot 3 brings many exciting features including native compilation support and Java 17 baseline.</p><p>Here is how you can get started quickly...</p>', 'Spring Boot 3 brings many exciting features including native compilation support and Java 17 baseline.', 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 3, 1, 1, NOW(), NOW()),
(2, 'The Future of Frontend: React Server Components', '<p>React Server Components (RSC) are changing how we build React applications. They allow you to render components on the server, reducing bundle size.</p>', 'React Server Components (RSC) are changing how we build React applications.', 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 4, 2, 1, DATE_SUB(NOW(), INTERVAL 1 DAY), DATE_SUB(NOW(), INTERVAL 1 DAY)),
(3, '10 Tips for Remote Work Productivity', '<p>Remote work is here to stay. Here are 10 tips to keep your productivity high while working from your living room.</p><ul><li>Create a dedicated workspace</li><li>Stick to a routine</li></ul>', 'Remote work is here to stay. Here are 10 tips to keep your productivity high while working from your living room.', 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 2, 3, 2, DATE_SUB(NOW(), INTERVAL 2 DAY), DATE_SUB(NOW(), INTERVAL 2 DAY)),
(4, 'Designing Better User Interfaces', '<p>UI design is not just about making things look pretty. It is about solving problems and making software intuitive.</p>', 'UI design is not just about making things look pretty. It is about solving problems and making software intuitive.', 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 5, 2, 5, DATE_SUB(NOW(), INTERVAL 3 DAY), DATE_SUB(NOW(), INTERVAL 3 DAY)),
(5, 'Bootstrapping a Startup in 2024', '<p>Funding is tight, but that shouldn''t stop you. Learn how to bootstrap your SaaS to profitability.</p>', 'Funding is tight, but that shouldn''t stop you. Learn how to bootstrap your SaaS to profitability.', 'https://images.unsplash.com/photo-1556761175-5973dc0f32b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 4, 1, 3, DATE_SUB(NOW(), INTERVAL 4 DAY), DATE_SUB(NOW(), INTERVAL 4 DAY));

-- 4. Insert Comments
INSERT IGNORE INTO comments (id, content, author_id, blog_post_id, created_at) VALUES
(1, 'Great article! Really helpful for a beginner like me.', 2, 1, NOW()),
(2, 'I completely agree with your points on RSC.', 3, 2, NOW()),
(3, 'Thanks for the tips! Setting up a dedicated workspace changed everything for me.', 1, 3, NOW());

-- 5. Insert Likes
INSERT IGNORE INTO likes (id, user_id, blog_post_id, created_at) VALUES
(1, 2, 1, NOW()),
(2, 3, 1, NOW()),
(3, 1, 2, NOW()),
(4, 2, 4, NOW()),
(5, 3, 5, NOW());
