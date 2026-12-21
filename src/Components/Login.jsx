import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/Login.css";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handelLogin = async (e) => {
        e.preventDefault();

        if (email === "" || password === "") {
            alert("Please fill in all fields");
            return;
        }

        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Login failed");
                return;
            }

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            alert("Login Successful!");

            navigate("/dashboard");

        } catch (error) {
            alert("Server connection failed. Backend check karo.");
            console.log(error);
        }
    };

    return (
        <div className="login-page">
            <div className="login-box">

                <h1>Student Skill Exchange</h1>

                <p className="login-subtitle">
                    Welcome back! Please login to your account.
                </p>

                <h2>Welcome Back!</h2>

                <p className="login-text">
                    Login to your student account
                </p>

                <form onSubmit={handelLogin}>

                    <label>Email Address</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <label>Password</label>

                    <div className="password-box">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <span onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? "Hide" : "Show"}
                        </span>
                    </div>

                    <button type="submit">Login</button>

                </form>

                <p className="register-text">
                    Don't have an account?
                    <a href="/register"> Register</a>
                </p>

            </div>
        </div>
    );
}

export default Login;