-- Insert default categories if they don't exist
INSERT INTO categories (name, description) VALUES ('Technology', 'All things tech, coding, and software development') ON DUPLICATE KEY UPDATE name=name;
INSERT INTO categories (name, description) VALUES ('Lifestyle', 'Health, fitness, and daily life') ON DUPLICATE KEY UPDATE name=name;
INSERT INTO categories (name, description) VALUES ('Business', 'Startups, finance, and entrepreneurship') ON DUPLICATE KEY UPDATE name=name;
INSERT INTO categories (name, description) VALUES ('Travel', 'Guides, tips, and experiences from around the world') ON DUPLICATE KEY UPDATE name=name;
INSERT INTO categories (name, description) VALUES ('Design', 'UI/UX, graphic design, and aesthetics') ON DUPLICATE KEY UPDATE name=name;
