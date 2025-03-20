CREATE DATABASE TravelPidgeon;
USE TravelPidgeon;

-- User Profile Table
CREATE TABLE UserProfile (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    user_name VARCHAR(15) UNIQUE NOT NULL,
    user_email VARCHAR(255) UNIQUE NOT NULL,
    user_passwordhashed VARCHAR(255) NOT NULL CHECK (LENGTH(user_passwordhashed) = 60), -- bcrypt hash validation
    user_profilepicture VARCHAR(512) NOT NULL, -- S3 URL for profile picture storage
    user_biography VARCHAR(255),
    user_followerlist JSON,
    user_followinglist JSON,
    user_blocklist JSON,
    user_favorite_spot JSON,
    user_roles INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Travel Spots Table
CREATE TABLE TravelSpots (
    travelspot_id INT AUTO_INCREMENT PRIMARY KEY,
    travelspot_name VARCHAR(255) UNIQUE NOT NULL,
    travelspot_info VARCHAR(255),
    travelspot_location JSON NOT NULL CHECK (JSON_VALID(travelspot_location)), -- Ensuring valid coordinates
    travelspot_media VARCHAR(512) NOT NULL, -- S3 URL for media storage
    travelspot_category INT NOT NULL,
    travelspot_tag JSON,
    submitted_by_user_id INT,
    travelspot_rating TINYINT CHECK (travelspot_rating BETWEEN 1 AND 5),
    travelspot_review JSON,
    travelspot_mapdata JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (submitted_by_user_id) REFERENCES UserProfile(user_id) ON DELETE SET NULL
);

-- Tags Table
CREATE TABLE Tags (
    tag_id INT AUTO_INCREMENT PRIMARY KEY,
    tag_name VARCHAR(15) NOT NULL UNIQUE
);

-- Posts Table
CREATE TABLE Posts (
    post_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    travelspot_id INT NOT NULL,
    post_content VARCHAR(255),
    post_media VARCHAR(512) NOT NULL, -- S3 URL for media storage
    post_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    post_likecount INT DEFAULT 0,
    comments JSON,
    FOREIGN KEY (user_id) REFERENCES UserProfile(user_id) ON DELETE CASCADE,
    FOREIGN KEY (travelspot_id) REFERENCES TravelSpots(travelspot_id) ON DELETE CASCADE
);

-- Comments Table
CREATE TABLE Comments (
    comment_id INT AUTO_INCREMENT PRIMARY KEY,
    post_id INT NOT NULL,
    user_id INT NOT NULL,
    comment_content VARCHAR(255) NOT NULL,
    comment_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    comment_likecount INT DEFAULT 0,
    FOREIGN KEY (post_id) REFERENCES Posts(post_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES UserProfile(user_id) ON DELETE CASCADE
);

-- Reviews Table
CREATE TABLE Reviews (
    review_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    travelspot_id INT NOT NULL,
    review_rating TINYINT CHECK (review_rating BETWEEN 1 AND 5),
    review_content VARCHAR(255),
    review_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES UserProfile(user_id) ON DELETE CASCADE,
    FOREIGN KEY (travelspot_id) REFERENCES TravelSpots(travelspot_id) ON DELETE CASCADE
);

-- Travel Itineraries Table
CREATE TABLE TravelItineraries (
    itinerary_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    itinerary_title VARCHAR(15) NOT NULL,
    itinerary_content VARCHAR(255),
    destination_list JSON NOT NULL CHECK (JSON_VALID(destination_list)),
    planned_time JSON NOT NULL CHECK (JSON_VALID(planned_time)),
    shared_users JSON,
    comments JSON,
    FOREIGN KEY (user_id) REFERENCES UserProfile(user_id) ON DELETE CASCADE
);

-- Messaging Table
CREATE TABLE Messaging (
    message_id INT AUTO_INCREMENT PRIMARY KEY,
    sender_user_id INT NOT NULL,
    receiver_user_id INT NOT NULL,
    message_content VARCHAR(255) NOT NULL,
    message_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    message_status TINYINT DEFAULT 0,
    FOREIGN KEY (sender_user_id) REFERENCES UserProfile(user_id) ON DELETE CASCADE,
    FOREIGN KEY (receiver_user_id) REFERENCES UserProfile(user_id) ON DELETE CASCADE
);

-- Notifications Table
CREATE TABLE Notifications (
    notifcation_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    notifcation_type VARCHAR(255) NOT NULL,
    related_entity_id INT,
    notifcation_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    notifcation_status TINYINT DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES UserProfile(user_id) ON DELETE CASCADE
);

-- Authentication Table
CREATE TABLE Authentication (
    auth_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    auth_provider VARCHAR(255),
    auth_token VARCHAR(255),
    auth_data TINYINT,
    FOREIGN KEY (user_id) REFERENCES UserProfile(user_id) ON DELETE CASCADE
);

-- Stored Procedures and Functions for API Calls

-- Sign Up
DELIMITER //
CREATE PROCEDURE SignUp(IN u_email VARCHAR(255), IN u_username VARCHAR(15), IN u_password VARCHAR(255))
BEGIN
    INSERT INTO UserProfile (user_email, user_name, user_passwordhashed) VALUES (u_email, u_username, u_password);
END //
DELIMITER ;

-- Login
DELIMITER //
CREATE PROCEDURE Login(IN u_email VARCHAR(255))
BEGIN
    SELECT user_id, user_name FROM UserProfile WHERE user_email = u_email;
END //
DELIMITER ;

-- Edit Profile
DELIMITER //
CREATE PROCEDURE EditProfile(IN u_id INT, IN u_picture_url VARCHAR(512), IN u_name VARCHAR(15), IN u_bio VARCHAR(255), IN u_email VARCHAR(255), IN u_password VARCHAR(255))
BEGIN
    UPDATE UserProfile SET user_profilepicture = u_picture_url, user_name = u_name, user_biography = u_bio, user_email = u_email, user_passwordhashed = u_password WHERE user_id = u_id;
END //
DELIMITER ;

-- Create Location
DELIMITER //
CREATE PROCEDURE CreateLocation(IN u_id INT, IN loc_name VARCHAR(255), IN loc_desc VARCHAR(255), IN loc_tags JSON, IN loc_location JSON, IN loc_media_url VARCHAR(512))
BEGIN
    INSERT INTO TravelSpots (submitted_by_user_id, travelspot_name, travelspot_info, travelspot_tag, travelspot_location, travelspot_media) VALUES (u_id, loc_name, loc_desc, loc_tags, loc_location, loc_media_url);
END //
DELIMITER ;

-- Search Locations
DELIMITER //
CREATE PROCEDURE Search(IN keyword VARCHAR(255))
BEGIN
    SELECT * FROM TravelSpots WHERE travelspot_name LIKE CONCAT('%', keyword, '%') OR travelspot_info LIKE CONCAT('%', keyword, '%');
END //
DELIMITER ;

-- Forgot Password
DELIMITER //
CREATE PROCEDURE ForgotPassword(IN u_email VARCHAR(255))
BEGIN
    SELECT user_id FROM UserProfile WHERE user_email = u_email;
END //
DELIMITER ;

-- Get Home Data
DELIMITER //
CREATE PROCEDURE GetHomeData()
BEGIN
    SELECT * FROM TravelSpots ORDER BY travelspot_rating DESC LIMIT 10;
END //
DELIMITER ;

-- View Profile
DELIMITER //
CREATE PROCEDURE ViewProfile(IN u_id INT)
BEGIN
    SELECT user_name, user_biography FROM UserProfile WHERE user_id = u_id;
END //
DELIMITER ;

-- View Location
DELIMITER //
CREATE PROCEDURE ViewLocation(IN loc_id INT)
BEGIN
    SELECT travelspot_name, travelspot_info, travelspot_media, travelspot_location FROM TravelSpots WHERE travelspot_id = loc_id;
END //
DELIMITER ;
