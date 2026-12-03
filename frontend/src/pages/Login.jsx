import React, { useState } from "react";
import "../styles/login.css";
import { MdOutlineEmail } from "react-icons/md";
import { CiLock } from "react-icons/ci";
import { VscEye } from "react-icons/vsc";
import { VscEyeClosed } from "react-icons/vsc";

import Todo_img from "../assets/todo-list-png.webp";
import Logo from "../assets/logo.png";

import { loginUser } from "../api/user.js";

const Login = ({ onlogin, onSignup }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailerror, setemailerror] = useState("");
  const [passwordError, setpasswordError] = useState("");

  const [showPassword, setshowPassword] = useState(false);
  const passwordVisibilty = () => {
    setshowPassword((curr) => !curr);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setemailerror("");
    setpasswordError("");

    const normalizedEmail = email.trim().toLowerCase();
    const users = JSON.parse(localStorage.getItem("user") || "[]");

    const user = users.find(
      (savedUser) => savedUser.email?.trim().toLowerCase() === normalizedEmail,
    );

    if (!user) {
      setemailerror("Email not registered");
      return;
    }

    if (user.password !== password) {
      setpasswordError("Incorrect email or password");
      return;
    }

    try {
      await loginUser({ email: normalizedEmail, password });
      onlogin();
    } catch (error) {
      console.error("Login failed:", error);
      setpasswordError("Unable to log in. Please try again.");
    }
  };

  return (
    <>
      <div className="login-pg">
        <aside className="brand-panel">
          <div className="taskly-logo">
            <img className="logo2" src={Logo} alt="logo" />
          </div>
          <img className="taskly-img" src={Todo_img} alt="todo_illustration" />

          <h2>Get things done</h2>
          <p>Saty organized, be productive</p>
        </aside>

        <form className="inpt-section" onSubmit={handleSubmit}>
          <div className="inpt-title">
            <h2>Welcome Back!</h2>
            <small>Login</small>
          </div>
          <div className="field-group">
            <div className="input-wrap">
              <MdOutlineEmail
                className="input-icon"
                strokeWidth={0.5}
                size={20}
              />

              <input
                className="inpt"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {emailerror && (
              <p className="field-error" role="alert">
                {emailerror}
              </p>
            )}

            <div className="input-wrap">
              <button
                className="password-toggle"
                type="button"
                onClick={passwordVisibilty}
                aria-label={showPassword ? "hide password" : "show password"}
              >
                {showPassword ? (
                  <VscEyeClosed aria-hidden="true" strokeWidth={1} size={20} color="black"/>
                ) : (
                  <VscEye aria-hidden="true" strokeWidth={1} size={20} color="black"/>
                )}
              </button>

              <CiLock className="input-icon" size={25} strokeWidth={1} />

              <input
                className="inpt"
                aria-describedby="passwrd-hint"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <small id="passwrd-hint" className="password-hint">
              Password should be at least 8 characters and include a symbol,
              e.g. !@#$%^&amp;*
            </small>

            {passwordError && (
              <p className="field-error" role="alert">
                {passwordError}
              </p>
            )}
          </div>

          <button className="login-btn" type="submit">
            Login now
          </button>

          <p>
            Don&apos;t have an account?{" "}
            <button className="btn-signup" type="button" onClick={onSignup}>
              Sign up
            </button>
          </p>
        </form>
      </div>
    </>
  );
};

export default Login;
