import React, { useState, useEffect } from "react";
import "../form/form.css";
import api from "../../api";

export default function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirm_password: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [userData, setUserData] = useState([]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.username ||
      !formData.email ||
      !formData.password ||
      !formData.confirm_password
    ) {
      setError("Please fill all fields");
      return;
    }

    if (formData.password !== formData.confirm_password) {
      setError("Passwords do not match");
      return;
    }

    try {
      const response = await api.post("/register", formData);

      console.log(response.data);

      setSuccess("Registered successfully!");
      setError("");

      // Clear form after successful registration
      setFormData({
        username: "",
        email: "",
        password: "",
        confirm_password: "",
      });

      // Refresh users list
      getUserdata();
    } catch (error) {
      console.error(error);

      setSuccess("");

      if (error.response) {
        setError(error.response.data.message || "Registration failed");
      } else {
        setError("Server connection failed");
      }
    }
  };

  const getUserdata = async () => {
    try {
      const response = await api.get("/getregisterdata");
      setUserData(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getUserdata();
  }, []);
 


  

  return (
    <section className="register">
      <div className="register-container">
        <h1>Register Form</h1>

        <form onSubmit={handleSubmit}>
          <div className="input-container">
            <label>Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
            />
          </div>

          <div className="input-container">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="input-container">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <div className="input-container">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirm_password"
              value={formData.confirm_password}
              onChange={handleChange}
            />
          </div>

          {error && <p className="error">{error}</p>}
          {success && <p className="success">{success}</p>}

          <button type="submit">Register</button>
        </form>

        <div className="user-list">
          <h2>Registered Users</h2>

          {userData.length > 0 ? (
            userData.map((user) => (
              <div key={user.id}>
                <p>Username: {user.username}</p>
                <p>Email: {user.email}</p>
                <hr />
              </div>
            ))
          ) : (
            <p>No users found</p>
          )}
        </div>
      </div>
    </section>
  );
}