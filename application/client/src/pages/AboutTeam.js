<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>About The Team</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            background-color: #ccc;
        }

        .header {
            background-color: #888;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px;
        }

        .logo {
            background-color: #aaa;
            padding: 10px;
        }

        .explore {
            background-color: #aaa;
            padding: 10px 20px;
            border-radius: 5px;
            cursor: pointer;
        }

        .main {
            display: flex;
            padding: 20px;
        }

        .images-section {
            flex: 1;
            background-color: #aad8ff;
            display: flex;
            align-items: center;
            justify-content: center;
            height: 500px;
            margin-right: 20px;
            position: relative;
            overflow: hidden;
        }

        .images-section::before,
        .images-section::after {
            content: "";
            position: absolute;
            background-color: rgba(255,255,255,0.5);
            border: 1px solid #000;
        }

        .images-section::before {
            content: 'Image of top Locations';
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            clip-path: polygon(0 0, 100% 0, 0 100%);
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .images-section::after {
            content: 'Image of newest Locations';
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            clip-path: polygon(100% 100%, 100% 0, 0 100%);
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .info-section {
            flex: 1;
            background-color: #888;
            padding: 20px;
            border-radius: 10px;
            overflow-y: auto;
            max-height: 500px;
        }

        .team-member {
            display: flex;
            align-items: center;
            padding: 10px 0;
            border-bottom: 1px solid #aaa;
        }

        .team-member:last-child {
            border-bottom: none;
        }

        .profile-pic {
            width: 60px;
            height: 60px;
            border-radius: 50%;
            background-color: #aad8ff;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            margin-right: 15px;
        }

        .team-info {
            flex: 1;
        }
    </style>
</head>
<body>

<div class="header">
    <div class="logo">Logo</div>
    <div class="explore">Explore</div>
</div>

<div class="main">
    <div class="images-section"></div>

    <div class="info-section">
        <h2>About The Team</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>

        <div class="team-member">
            <div class="profile-pic">PP</div>
            <div class="team-info">
                <strong>NamePlaceholder</strong>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.</p>
            </div>
        </div>

        <div class="team-member">
            <div class="profile-pic">PP</div>
            <div class="team-info">
                <strong>NamePlaceholder</strong>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.</p>
            </div>
        </div>

        <div class="team-member">
            <div class="profile-pic">PP</div>
            <div class="team-info">
                <strong>NamePlaceholder</strong>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.</p>
            </div>
        </div>

        <div class="team-member">
            <div class="profile-pic">PP</div>
            <div class="team-info">
                <strong>NamePlaceholder</strong>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.</p>
            </div>
        </div>

        <div class="team-member">
            <div class="profile-pic">PP</div>
            <div class="team-info">
                <strong>NamePlaceholder</strong>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.</p>
            </div>
        </div>

    </div>
</div>

</body>
</html>
