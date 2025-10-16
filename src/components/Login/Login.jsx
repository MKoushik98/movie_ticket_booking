// Login.js
import React, { useContext, useState } from "react";
import "./login.css";
import logo1 from "./reels.jpg"; // add your image in src folder
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../Context/AuthContext";

const Login = () => {
    const navigate = useNavigate();
    const {login}=useContext(AuthContext);
    const [formValue, setFormValue] = useState({
        uemail: '', upass: ''
    });
    const [message, setMessage] = useState("");
    const handleChange = (e) => {
        setFormValue({ ...formValue, [e.target.name]: e.target.value });
    }

   const handleLogin = () => {
  axios.post("http://localhost:5000/login", formValue)
    .then(res => {
      if(res.data.msg === "Login Successful") {
        login(res.data.userName); // sets context + localStorage
        navigate("/"); // redirect to home
      } else {
        alert("Invalid credentials");
      }
    });
};
    return (
        <div className="login-container">

            <div className="login-card" >
                <button className="close-btn" onClick={() => { navigate(-1) }} >
                    <i className="bi bi-x"></i>
                </button>
                <div className="login-left">
                    <img src={logo1} alt="Login Visual" />
                </div>
                <div className="login-right">
                    <h2>Welcome Back</h2>
                    <p>Login to continue</p>

                    <input type="email" placeholder="Email" name="uemail" required onChange={handleChange} />
                    <input type="password" placeholder="Password" name="upass" required onChange={handleChange} />
                    <button type="submit" onClick={handleLogin}>Log In</button>

                    <div className="float-right mt-3"><Link className="float-right" to={"/register"}>New User ?Register</Link></div>

                </div>
            </div>
        </div>
    );
};

export default Login;
