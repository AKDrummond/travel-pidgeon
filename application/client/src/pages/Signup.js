/**************************************************************
 * Class::  csc648-848-05 Spring 2025
 * Name:: Alexander Drummond
 *
 * Student IDs:: 921780909
 * GitHub-Name:: AKDrummond 
 * Project:: TravelPigeon
 *
 * File:: Signup.js
 *
 * Description:: The signup page allows users to create valid accounts and add them to the database.
 * 
 **************************************************************/
import React, { useState } from "react";
import axios from "axios";
import "./Signup.css";

const SignupPage = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [isCodeValid, setIsCodeValid] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [tosCheck, setTosCheck] = useState(false);

  const handleCodeSend = () => {
    if (!emailSent) {
      alert(
        "📧 Verification code: 123456\n(This is a placeholder while email verification is WIP.)"
      );
      setEmailSent(true);
    } else {
      if (code === "123456") {
        alert("✅ Code accepted! You can now complete signup.");
        setIsCodeValid(true);
      } else {
        alert("❌ Invalid code. WIP – try typing 123456.");
        setIsCodeValid(false);
      }
    }
  };

  const handleSignup = async () => {
    if (
      !email ||
      !password ||
      !username ||
      !code ||
      !isCodeValid ||
      !tosCheck
    ) {
      alert("Please fill all fields correctly.");
      return;
    }

    try {
      const response = await axios.post("/api/user/signup", {
        email,
        password,
        username,
        tosCheck,
      });

      if (response.status === 200) {
        alert("Signup successful!");
        window.location.href = "/login";
      } else {
        alert("Signup failed");
      }
    } catch (error) {
      alert("Error during signup");
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-box">
        <h2>Signup</h2>
        <input
          className="input-field"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="input-field"
          placeholder="Username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          className="input-field"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className="code-field">
          <input
            className="input-field code-input"
            placeholder="6-digit code"
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <button className="send-btn" onClick={handleCodeSend}>
            {emailSent ? "Verify" : "Send Email"}
          </button>
        </div>
        <div className="checkbox-tos">
          <p className="tos-link">
            Read our
            <a href="/terms"> Terms of Service </a>
          </p>
          <input
            className="tos-checkbox"
            type="checkbox"
            defaultChecked={false}
            onChange={(e) => setTosCheck(e.target.checked)}
          />
        </div>
        <button
          className="next-btn"
          onClick={handleSignup}
          disabled={!isCodeValid}
        >
          Next
        </button>
        <p className="login-link">
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
