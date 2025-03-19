<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Signup Page</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            display: flex;
            align-items: center;
            justify-content: center;
            background-color: #ddd;
            height: 100vh;
            margin: 0;
        }

        .container {
            background-color: #aaa;
            padding: 40px;
            border-radius: 10px;
            box-shadow: 0 4px 8px rgba(0,0,0,0.2);
            text-align: center;
            width: 320px;
        }

        input[type="email"],
        input[type="password"],
        input[type="text"] {
            width: 100%;
            padding: 10px;
            margin-bottom: 10px;
            border: none;
            border-radius: 3px;
        }

        button {
            width: 100%;
            padding: 10px;
            background-color: #888;
            border: none;
            color: white;
            border-radius: 3px;
            cursor: pointer;
        }

        button:hover {
            background-color: #777;
        }

        .send-btn {
            display: inline-block;
            width: 80px;
            padding: 10px;
            margin-left: 5px;
        }

        .code-container {
            display: flex;
        }

        .link {
            color: blue;
            cursor: pointer;
        }

        .logo {
            position: absolute;
            top: 20px;
            left: 20px;
            background-color: #ccc;
            padding: 10px;
        }
    </style>
</head>
<body>

<div class="logo">Logo</div>

<div class="container">
    <h2>Signup</h2>
    <input type="email" placeholder="Email" id="email">
    <input type="password" placeholder="Password" id="password">

    <div class="code-container">
        <input type="text" placeholder="6-digit code" id="code">
        <button class="send-btn" onclick="sendCode()">Send</button>
    </div>

    <button onclick="submitForm()">Next</button>
    <p>Already have an account? <span class="link">Login</span></p>
</div>

<script>
    function sendCode() {
        const email = document.getElementById('email').value;
        if (!email) {
            alert('Please enter your email first.');
            return;
        }
        alert('Verification code sent to ' + email);
    }

    function submitForm() {
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const code = document.getElementById('code').value;

        if (!email || !password || !code) {
            alert('Please fill in all fields.');
            return;
        }

        alert('Signup successful!');
    }
</script>

</body>
</html>
