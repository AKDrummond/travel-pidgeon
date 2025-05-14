CREATE DATABASE TravelPidgeon;
USE TravelPidgeon;

-- ===============================
-- Table Definitions
-- ===============================

CREATE TABLE IF NOT EXISTS Users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    username VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    profile_picture_url VARCHAR(2083), -- Supposed to be an AWS S3 URL
    name VARCHAR(255),
    bio TEXT,
    followers_count INT DEFAULT 0,
    following_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FULLTEXT (username, name, bio)
);

CREATE TABLE IF NOT EXISTS Locations (
    location_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    tags VARCHAR(255),
    location POINT NOT NULL, -- Geographical coordinates (longitude, latitude)
    media_url VARCHAR(2083), -- AWS S3 URL for images/videos
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id),
    FULLTEXT (name, description, tags)
);

 CREATE TABLE IF NOT EXISTS VisitedLocations (  -- relations table for users and locations 
     user_id INT NOT NULL,
     location_id INT NOT NULL,
     visited_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     PRIMARY KEY (user_id, location_id),
     FOREIGN KEY (user_id) REFERENCES Users(user_id),
     FOREIGN KEY (location_id) REFERENCES Locations(location_id)
 );


CREATE TABLE IF NOT EXISTS Location_Views (
    view_id INT AUTO_INCREMENT PRIMARY KEY,
    location_id INT NOT NULL,
    viewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (location_id) REFERENCES Locations(location_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS Posts (
    post_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    location_id INT,
    post_content TEXT,
    post_media VARCHAR(2083), -- AWS S3 URL for images/videos
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id),
    FOREIGN KEY (location_id) REFERENCES Locations(location_id),
    FULLTEXT (post_content)
);

CREATE TABLE IF NOT EXISTS SavedPosts (
    user_id INT NOT NULL,
    post_id INT NOT NULL,
    saved_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, post_id),
    FOREIGN KEY (user_id) REFERENCES Users(user_id),
    FOREIGN KEY (post_id) REFERENCES Posts(post_id)
);

CREATE TABLE IF NOT EXISTS Comments (
    comment_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    post_id INT NOT NULL,
    itinerary_id INT,  -- Added here directly
    comment_content TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES Users(user_id),
    FOREIGN KEY (post_id) REFERENCES Posts(post_id),
    FOREIGN KEY (itinerary_id) REFERENCES Itineraries(itinerary_id) ON DELETE CASCADE
);

-- Modify Comments table to include a foreign key for Itineraries (One-to-Many)
ALTER TABLE Comments
ADD COLUMN itinerary_id INT,
ADD CONSTRAINT fk_comments_itinerary FOREIGN KEY (itinerary_id) REFERENCES Itineraries(itinerary_id) ON DELETE CASCADE;

CREATE TABLE IF NOT EXISTS Likes (
    user_id INT NOT NULL,
    post_id INT NOT NULL,
    liked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, post_id),
    FOREIGN KEY (user_id) REFERENCES Users(user_id),
    FOREIGN KEY (post_id) REFERENCES Posts(post_id)
);

CREATE TABLE IF NOT EXISTS Reviews (
    review_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    location_id INT NOT NULL,
    review_rating INT,
    review_content TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id),
    FOREIGN KEY (location_id) REFERENCES Locations(location_id)
);

CREATE TABLE IF NOT EXISTS Itineraries (
    itinerary_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    itinerary_title VARCHAR(255) NOT NULL,
    itinerary_content TEXT,
    itinerary_media VARCHAR(2083), -- AWS S3 URL for images/videos
    itinerary_description TEXT,      
    plan VARCHAR(2083), 
    shared_users TEXT,           -- comma-separated list of user IDs
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

 CREATE TABLE IF NOT EXISTS Messages (
     message_id INT AUTO_INCREMENT PRIMARY KEY,
     sender_user_id INT NOT NULL,
     receiver_user_id INT NOT NULL,
     message_content TEXT NOT NULL,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     CONSTRAINT fk_sender FOREIGN KEY (sender_user_id) REFERENCES Users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
     CONSTRAINT fk_receiver FOREIGN KEY (receiver_user_id) REFERENCES Users(user_id) ON DELETE CASCADE ON UPDATE CASCADE
 );

CREATE TABLE IF NOT EXISTS Notifications (
    notification_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,                     -- recipient of the notification
    message TEXT,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    type ENUM('like', 'comment', 'follow') NOT NULL,
    source_user_id INT,                       -- who triggered the notification
    post_id INT DEFAULT NULL,                 -- nullable; only for likes/comments

    FOREIGN KEY (source_user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (post_id) REFERENCES Posts(post_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE
);


CREATE TABLE IF NOT EXISTS NotificationSettings (
    setting_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    setting_type ENUM('like', 'comment', 'follow') NOT NULL,
    is_enabled BOOLEAN DEFAULT TRUE,
    UNIQUE (user_id, setting_type),
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);


CREATE TABLE IF NOT EXISTS Bookmarks (
    user_id INT NOT NULL,
    itinerary_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, itinerary_id),
    FOREIGN KEY (user_id) REFERENCES Users(user_id),
    FOREIGN KEY (itinerary_id) REFERENCES Itineraries(itinerary_id)
);

CREATE TABLE IF NOT EXISTS Accounts (
    account_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,  -- Owner
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

CREATE TABLE IF NOT EXISTS Profiles (
    profile_id INT AUTO_INCREMENT PRIMARY KEY,
    account_id INT NOT NULL,
    profile_name VARCHAR(100) NOT NULL,
    avatar_url VARCHAR(2083),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (account_id) REFERENCES Accounts(account_id)
); 

CREATE TABLE IF NOT EXISTS Tags (
    tag_id INT AUTO_INCREMENT PRIMARY KEY,
    tag_name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS LocationTags (
    location_id INT NOT NULL,
    tag_id INT NOT NULL,
    PRIMARY KEY (location_id, tag_id),
    FOREIGN KEY (location_id) REFERENCES Locations(location_id),
    FOREIGN KEY (tag_id) REFERENCES Tags(tag_id)
);

CREATE TABLE IF NOT EXISTS PostTags (
    post_id INT NOT NULL,
    tag_id INT NOT NULL,
    PRIMARY KEY (post_id, tag_id),
    FOREIGN KEY (post_id) REFERENCES Posts(post_id),
    FOREIGN KEY (tag_id) REFERENCES Tags(tag_id)
);

CREATE TABLE IF NOT EXISTS Categories (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(100) NOT NULL UNIQUE
);


CREATE TABLE IF NOT EXISTS LocationCategories (
    location_id INT NOT NULL,
    category_id INT NOT NULL,
    PRIMARY KEY (location_id, category_id),
    FOREIGN KEY (location_id) REFERENCES Locations(location_id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES Categories(category_id) ON DELETE CASCADE
);





-- Creates a junction table to establish Many-to-Many between Itineraries and Locations
DROP TABLE IF EXISTS Itinerary_Locations;
CREATE TABLE IF NOT EXISTS Itinerary_Locations (
    itinerary_id INT NOT NULL,
    location_id INT NOT NULL,
    visit_time DATETIME,                         -- When the user plans to visit this location
    custom_description TEXT,                     -- Custom note written by the user
    custom_image_url VARCHAR(2083),              -- Optional: override default location image
    PRIMARY KEY (itinerary_id, location_id),
    FOREIGN KEY (itinerary_id) REFERENCES Itineraries(itinerary_id) ON DELETE CASCADE,
    FOREIGN KEY (location_id) REFERENCES Locations(location_id) ON DELETE CASCADE
);


-- Roles Table
CREATE TABLE Roles (
    role_id INT AUTO_INCREMENT PRIMARY KEY,
    role_name VARCHAR(255) NOT NULL UNIQUE
);

-- User_Roles Junction Table (Many-to-Many between Users and Roles)
CREATE TABLE User_Roles (
    user_id INT,
    role_id INT,
    PRIMARY KEY (user_id, role_id),
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (role_id) REFERENCES Roles(role_id) ON DELETE CASCADE
);

-- Components Table
CREATE TABLE Components (
    component_id INT AUTO_INCREMENT PRIMARY KEY,
    component_name VARCHAR(255) NOT NULL UNIQUE
);

-- Permissions Table
CREATE TABLE Permissions (
    permission_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    component_id INT,
    token VARCHAR(255), -- e.g., 'read', 'write', 'delete'
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (component_id) REFERENCES Components(component_id) ON DELETE CASCADE
);

-- ===============================
-- Indexes
-- ===============================

-- Index to speed up time-based view queries
CREATE INDEX idx_viewed_at ON Location_Views(viewed_at);

-- Index for faster joins on Posts by location
-- CREATE INDEX idx_-- post_location ON Posts(travelspot_id);  

-- Index for filtering Locations by created time
CREATE INDEX idx_location_created_at ON Locations(created_at);

-- Index to speed up comment lookups by post
CREATE INDEX idx_comment_post ON Comments(post_id);

-- ===============================
-- Queries
-- ===============================

-- Top locations this week
SELECT l.location_id, l.name, COUNT(v.view_id) AS view_count
FROM Locations l
JOIN Location_Views v ON l.location_id = v.location_id
WHERE v.viewed_at >= NOW() - INTERVAL 7 DAY
GROUP BY l.location_id
ORDER BY view_count DESC
LIMIT 10; 

-- Top locations this month
SELECT l.location_id, l.name, COUNT(v.view_id) AS view_count
FROM Locations l
JOIN Location_Views v ON l.location_id = v.location_id
WHERE v.viewed_at >= NOW() - INTERVAL 1 MONTH
GROUP BY l.location_id
ORDER BY view_count DESC
LIMIT 10;

-- Top locations all time 
SELECT l.location_id, l.name, COUNT(v.view_id) AS view_count
FROM Locations l
JOIN Location_Views v ON l.location_id = v.location_id
GROUP BY l.location_id
ORDER BY view_count DESC
LIMIT 10;

-- Only users can see thier saved posts 
-- Provide value as an array on back end
SELECT P.*
FROM SavedPosts SP
JOIN Posts P ON SP.post_id = P.post_id
WHERE SP.user_id = ?;


-- ===============================
-- Stored Procedures
-- ===============================

DELIMITER $$

-- User Management

DROP PROCEDURE IF EXISTS SignUp $$
CREATE PROCEDURE SignUp(
    IN p_email VARCHAR(255),
    IN p_username VARCHAR(255),
    IN p_password_hash VARCHAR(255)
)
BEGIN
    INSERT INTO Users(email, username, password_hash)
    VALUES (p_email, p_username, p_password_hash);
END $$
 
DROP PROCEDURE IF EXISTS Login $$
CREATE PROCEDURE Login(
    IN p_email VARCHAR(255)
)
BEGIN
    SELECT user_id, email, username, profile_picture_url, name, bio
    FROM Users
    WHERE email = p_email;
END $$
 
DROP PROCEDURE IF EXISTS EditProfile $$
CREATE PROCEDURE EditProfile(
    IN p_user_id INT,
    IN p_profile_picture_url VARCHAR(2083),
    IN p_name VARCHAR(255),
    IN p_bio TEXT,
    IN p_email VARCHAR(255),
    IN p_password_hash VARCHAR(255)
)
BEGIN
    UPDATE Users
    SET profile_picture_url = p_profile_picture_url,
        name = p_name,
        bio = p_bio,
        email = p_email,
        password_hash = p_password_hash,
        updated_at = CURRENT_TIMESTAMP
    WHERE user_id = p_user_id;
END $$
 
DROP PROCEDURE IF EXISTS ViewProfile $$
CREATE PROCEDURE ViewProfile(
    IN p_user_id INT
)
BEGIN
    SELECT user_id, email, username, profile_picture_url, name, bio
    FROM Users
    WHERE user_id = p_user_id;
END $$

-- Locations and Posts

DROP PROCEDURE IF EXISTS CreateLocation $$
CREATE PROCEDURE CreateLocation(
    IN p_user_id INT,
    IN p_name VARCHAR(255),
    IN p_description TEXT,
    IN p_tags VARCHAR(255),
    IN p_location VARCHAR(255),
    IN p_media_url VARCHAR(2083)
)
BEGIN
    INSERT INTO Locations(user_id, name, description, tags, location, media_url)
    VALUES (p_user_id, p_name, p_description, p_tags, p_location, p_media_url);
END $$
 
DROP PROCEDURE IF EXISTS ViewLocation $$
CREATE PROCEDURE ViewLocation(
    IN p_location_id INT
)
BEGIN
    SELECT *
    FROM Locations
    WHERE location_id = p_location_id;
END $$

DROP PROCEDURE IF EXISTS CreatePost $$
CREATE PROCEDURE CreatePost(
    IN p_user_id INT,
    IN p_location_id INT,
    IN p_post_content TEXT,
    IN p_post_media VARCHAR(2083)
)
BEGIN
    INSERT INTO Posts(user_id, location_id, post_content, post_media)
    VALUES (p_user_id, p_location_id, p_post_content, p_post_media);
END $$
 
DROP PROCEDURE IF EXISTS ViewPost $$
CREATE PROCEDURE ViewPost(
    IN p_post_id INT
)
BEGIN
    SELECT *
    FROM Posts
    WHERE post_id = p_post_id;
END $$

-- Search Functionality


DROP PROCEDURE IF EXISTS Search $$
-- CREATE PROCEDURE Search(
--     IN p_keyword VARCHAR(255)
-- )
-- BEGIN
--     -- Searches both Locations (by name) and Posts (by content)
--     SELECT * FROM Locations WHERE name LIKE CONCAT('%', p_keyword, '%')
--     UNION
--     SELECT * FROM Posts WHERE post_content LIKE CONCAT('%', p_keyword, '%');
-- END $$

-- Comments

-- DROP PROCEDURE IF EXISTS AddComment $$
-- CREATE PROCEDURE AddComment(
--     IN p_user_id INT,
--     IN p_post_id INT,
--     IN p_comment_content TEXT
-- )
-- BEGIN
--     INSERT INTO Comments(user_id, post_id, comment_content)
--     VALUES (p_user_id, p_post_id, p_comment_content);
-- END $$

DROP PROCEDURE IF EXISTS ViewComments $$
CREATE PROCEDURE ViewComments(
    IN p_post_id INT
)
BEGIN
    SELECT *
    FROM Comments
    WHERE post_id = p_post_id;
END $$

-- Reviews

DROP PROCEDURE IF EXISTS AddReview $$
CREATE PROCEDURE AddReview(
    IN p_user_id INT,
    IN p_location_id INT,
    IN p_review_rating INT,
    IN p_review_content TEXT
)
BEGIN
    INSERT INTO Reviews(user_id, location_id, review_rating, review_content)
    VALUES (p_user_id, p_location_id, p_review_rating, p_review_content);
END $$

DROP PROCEDURE IF EXISTS ViewReviews $$
CREATE PROCEDURE ViewReviews(
    IN p_location_id INT
)
BEGIN
    SELECT *
    FROM Reviews
    WHERE location_id = p_location_id;
END $$

-- Travel Itineraries

DROP PROCEDURE IF EXISTS CreateItinerary $$
CREATE PROCEDURE CreateItinerary(
    IN p_user_id INT,
    IN p_itinerary_title VARCHAR(255),
    IN p_itinerary_content TEXT,
    IN p_destination_list TEXT,
    IN p_planned_time DATETIME,
    IN p_shared_users TEXT
)
BEGIN
    INSERT INTO Itineraries(user_id, itinerary_title, itinerary_content, destination_list, planned_time, shared_users)
    VALUES (p_user_id, p_itinerary_title, p_itinerary_content, p_destination_list, p_planned_time, p_shared_users);
END $$

DROP PROCEDURE IF EXISTS ViewItinerary $$
CREATE PROCEDURE ViewItinerary(
    IN p_itinerary_id INT
)
BEGIN
    SELECT *
    FROM Itineraries
    WHERE itinerary_id = p_itinerary_id;
END $$

-- Messaging

DROP PROCEDURE IF EXISTS SendMessage $$
CREATE PROCEDURE SendMessage(
    IN p_sender_user_id INT,
    IN p_receiver_user_id INT,
    IN p_message_content TEXT
)
BEGIN
    INSERT INTO Messages(sender_user_id, receiver_user_id, message_content)
    VALUES (p_sender_user_id, p_receiver_user_id, p_message_content);
END $$

DROP PROCEDURE IF EXISTS ViewMessages $$
CREATE PROCEDURE ViewMessages(
    IN p_user_id INT
)
BEGIN
    SELECT *
    FROM Messages
    WHERE sender_user_id = p_user_id OR receiver_user_id = p_user_id;
END $$

-- Notifications

DROP PROCEDURE IF EXISTS GetNotifications $$
CREATE PROCEDURE GetNotifications(
    IN p_user_id INT
)
BEGIN
    SELECT *
    FROM Notifications
    WHERE user_id = p_user_id;
END $$

DROP PROCEDURE IF EXISTS MarkNotificationRead $$
CREATE PROCEDURE MarkNotificationRead(
    IN p_notification_id INT
)
BEGIN
    UPDATE Notifications
    SET is_read = TRUE
    WHERE notification_id = p_notification_id;
END $$

-- Password Recovery

DROP PROCEDURE IF EXISTS ForgotPassword $$
CREATE PROCEDURE ForgotPassword(
    IN p_email VARCHAR(255)
)
BEGIN
    -- Returns the user ID for password reset purposes
    SELECT user_id
    FROM Users
    WHERE email = p_email;
END $$

-- Homepage Data

DROP PROCEDURE IF EXISTS GetHomeData $$
CREATE PROCEDURE GetHomeData()
BEGIN
    -- Example: Fetch the 10 most recent locations as top recommendations.
    SELECT *
    FROM Locations
    ORDER BY created_at DESC
    LIMIT 10;
END $$

DROP PROCEDURE IF EXISTS ChangePassword $$
CREATE PROCEDURE ChangePassword(
    IN p_username VARCHAR(255),
    IN p_current_password_hash VARCHAR(255),
    IN p_new_password_hash VARCHAR(255)
)
BEGIN
    DECLARE user_exists INT DEFAULT 0;

    -- Verify that the current password matches
    SELECT COUNT(*) INTO user_exists
    FROM Users
    WHERE username = p_username AND password_hash = p_current_password_hash;

    IF user_exists = 1 THEN
        -- Password matches, update to new password
        UPDATE Users
        SET password_hash = p_new_password_hash,
            updated_at = CURRENT_TIMESTAMP
        WHERE username = p_username;
    ELSE
        -- Password incorrect: notify caller
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Current password is incorrect.';
    END IF;
END $$
DELIMITER ;




