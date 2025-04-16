<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Edit Profile</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #ddd;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
        }

        .logo {
            position: absolute;
            top: 20px;
            left: 20px;
            background-color: #ccc;
            padding: 10px;
        }

        .edit-profile {
            background-color: #aaa;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 4px 8px rgba(0,0,0,0.2);
            width: 350px;
            position: relative;
        }

        input[type="text"], input[type="password"], textarea {
            width: 100%;
            padding: 8px;
            margin-bottom: 10px;
            border: none;
            border-radius: 5px;
            resize: none;
        }

        .section {
            margin-bottom: 15px;
            border-bottom: 1px solid #888;
            padding-bottom: 10px;
        }

        .send-btn {
            padding: 8px;
            margin-left: 5px;
            border-radius: 5px;
            cursor: pointer;
        }

        button {
            width: 100%;
            padding: 10px;
            background-color: #888;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            margin-top: 10px;
        }

        button:hover, .send-btn:hover {
            background-color: #777;
        }

        .profile-pic {
            position: absolute;
            right: 20px;
            top: 20px;
            width: 60px;
            height: 60px;
            background-color: #4a90e2;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #fff;
            cursor: pointer;
        }

        .add-pic {
            position: absolute;
            bottom: 0;
            right: 0;
            background-color: #555;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #fff;
            cursor: pointer;
        }

        .footer-text {
            text-align: center;
            margin-top: 10px;
            font-size: 14px;
        }

        .link {
            color: blue;
            cursor: pointer;
        }
    </style>
</head>
<body>

<div class="logo">Logo</div>

<div class="edit-profile">
    <h3>Edit Profile</h3>

    <div class="profile-pic">Profile Pic
        <div class="add-pic">+</div>
    </div>

    <div class="section">
        <label>Username</label>
        <input type="text" placeholder="New Username">
    </div>

    <div class="section">
        <label>Bio</label>
        <textarea placeholder="Text" maxlength="60"></textarea>
    </div>

    <div class="section">
        <label>Email</label>
        <input type="password" placeholder="Current Password">
        <input type="text" placeholder="New email">
        <div style="display:flex;">
            <input type="text" placeholder="6-digit code">
            <button class="send-btn">Send</button>
        </div>
    </div>

    <div class="section">
        <label>Password</label>
        <input type="password" placeholder="Current Password">
        <input type="password" placeholder="New Password">
        <input type="password" placeholder="Confirm Password">
        <div style="display:flex;">
            <input type="text" placeholder="6-digit code">
            <button class="send-btn">Send</button>
        </div>
    </div>

    <button onclick="saveProfile()">Done</button>

    <div class="footer-text">Already have an account? <span class="link">Login</span></div>
</div>

<script>
    function saveProfile() {
        alert('Profile updated successfully!');
    }
</script>

</body>
</html>
