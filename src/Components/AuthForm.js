import React, { useState } from "react";

export default function AuthForm() {
  const [mode, setMode] = useState("login"); // "login" or "signup"

  // Form states
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Validation errors
  const [errors, setErrors] = useState({});

  // ✅ Real-time validation function
  const validate = () => {
    let newErrors = {};

    // Email validation
    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Enter a valid email address";
    }

    // Phone validation (Signup only)
    if (mode === "signup") {
      if (!phone) {
        newErrors.phone = "Phone number is required";
      } else if (!/^[0-9]{10}$/.test(phone)) {
        newErrors.phone = "Phone must be 10 digits";
      }
    }

    // Password validation
    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    // Confirm password validation (Signup only)
    if (mode === "signup" && password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      if (mode === "login") {
        alert("✅ Login successful (simulate API call)");
      } else {
        alert("🎉 Signup successful (simulate API call)");
      }
    }
  };

  return (
    <div className="container">
      <div className="form-container">
        {/* Toggle Buttons */}
        <div className="form-toggle">
          <button
            className={mode === "login" ? "active" : ""}
            onClick={() => setMode("login")}
          >
            Login
          </button>
          <button
            className={mode === "signup" ? "active" : ""}
            onClick={() => setMode("signup")}
          >
            Signup
          </button>
        </div>

        {/* Form */}
        <form className="form" onSubmit={handleSubmit}>
          <h2>{mode === "login" ? "Login Form" : "Signup Form"}</h2>

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              validate();
            }}
          />
          {errors.email && <p className="error">{errors.email}</p>}

          {/* Phone (Signup only) */}
          {mode === "signup" && (
            <>
              <input
                type="text"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  validate();
                }}
              />
              {errors.phone && <p className="error">{errors.phone}</p>}
            </>
          )}

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              validate();
            }}
          />
          {errors.password && <p className="error">{errors.password}</p>}

          {/* Confirm Password (Signup only) */}
          {mode === "signup" && (
            <>
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  validate();
                }}
              />
              {errors.confirmPassword && (
                <p className="error">{errors.confirmPassword}</p>
              )}
            </>
          )}

          <button type="submit">
            {mode === "login" ? "Login" : "Signup"}
          </button>
        </form>
      </div>
    </div>
  );
}
