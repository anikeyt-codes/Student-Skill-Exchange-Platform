import { useState } from "react";
import '../Styles/Login.css';
import React from "react"

function Login() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handelLogin = (e) => {
        e.preventDefault();

        if (email === '' || password === '') {
            alert('Please fill in all fields');
            return;
        }

        alert ("Login Successfull!");
    }

    return (
        <div className="login-page">

            <div className="login-box">


                <h1>Student Skill Exchange</h1>

                <p className="login-subtitle">Welcome back! Please login to your account.</p>

                <h2>Welcome Back!</h2>

                <p className="login-text">Login to your student account</p>

                <form onSubmit={handelLogin}>

                    <label>Email Adress</label>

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
                       
                       <span
                       onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? "Hide" : "Show"}
                       </span>

                    </div>
                    <button type="submit">Login</button>
                </form>
                <p className="register-text">
                    Don't have an account?
                     <a href="/register">Register</a>
                </p>
            </div>

        </div>
    );

}

export default Login;