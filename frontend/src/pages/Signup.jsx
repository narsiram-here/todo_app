import React, { useState } from "react";
import "../styles/signup.css";
import logo from "../assets/logo.png";
import Todo_list from "../assets/todo-list-png.webp";
import { registerUser } from "../api/user";

const Signup = ({ onSignup, onlogin, onError }) => {
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formdata, setformdata] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setformdata({ ...formdata, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (formdata.password !== formdata.confirmPassword) {
      const message = "Passwords do not match.";
      setErrorMessage(message);
      onError?.(message);
      return;
    }

    setIsSubmitting(true);
    try {
      await registerUser(formdata);
      onSignup();
    } catch (error) {
      console.error("Signup failed:", error);
      const message =
        error.message || "Unable to create account. Please try again.";
      setErrorMessage(message);
      onError?.(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="signup-pg">
        <div className="img-section">
          <img className="logo" src={logo} alt="img__" />
          <img className="illustration" src={Todo_list} alt="todo_list" />

          <p>Do it now!</p>
        </div>

        <div className="signup-section">
          <div className="signup-title">
            <h2>Create Account</h2>
            <small>Join Taskly and start your journery</small>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full name"
              required
              value={formdata.name}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              value={formdata.email}
              onChange={handleChange}
              title="Use at least 8 characters and include one symbol: !@#$%^&*"
              aria-describedby="signup-password-hint"
            />
            <small id="signup-email-hint" className="password-hint">
              Enter a valid email address, e.g. name@example.com.
            </small>

            <div className="sigup-password-hint">
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formdata.password}
                onChange={handleChange}
                required
                minLength={8}
                pattern="(?=.*[!@#$%^&*]).{8,}"
                title="Use at least 8 characters and include one symbol: !@#$%^&*"
                aria-describedby="signup-password-hint"
              />
              <small id="signup-password-hint" className="password-hint">
                At least 8 characters and one symbol, e.g. !@#$%^&amp;*
              </small>
            </div>

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              required
              value={formdata.confirmPassword}
              onChange={handleChange}
            />
            {errorMessage && (
              <p className="field-error" role="alert">
                {errorMessage}
              </p>
            )}
            <button
              className="signup-btn"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating account..." : "Sign up"}
            </button>
          </form>

          <p>
            Already have an account ?{" "}
            <button type="button" className="btn-login" onClick={onlogin}>
              login
            </button>
          </p>
        </div>
      </div>
    </>
  );
};

export default Signup;
