// Register.jsx
import React, { useState } from "react";
import "./register.css";
import bgImage from "./reels.jpg"; // add a background image in src folder
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Register = () => {
    const navigate = useNavigate();
    const [formValue, setFormValue] = useState({
      uname:'',uphone:'',uemail:'',upassword:''
    });

    const handleChange=(e)=>{
        setFormValue({...formValue,[e.target.name]:e.target.value});
    }

    const formSubmit = () => {
       axios.post("http://localhost:5000/register",formValue).then((res)=>{
        alert(res.data.msg);
       });
    }

    return (
        <div className="register-container">
            <div className="register-card">
                <button className="close-btn" onClick={() => navigate(-1)}>
                    <i className="bi bi-x"></i>
                </button>

                <div className="register-left">
                    <img src={bgImage} alt="Register Visual" />
                </div>

                <div className="register-right">
                    <h2>Create Account</h2>
                    <p>Join us today!</p>

                 
                        <input type="text" placeholder="Full Name" name="uname"  required onChange={handleChange} />
                        <input type="phone" placeholder="Phone" name="uphone"  required onChange={handleChange} />
                        <input type="email" placeholder="Email" name="uemail"  required onChange={handleChange} />
                        <input type="password" placeholder="Password" name="upass"  required onChange={handleChange} />
                        {/* <input type="password" placeholder="Confirm Password" required /> */}
                        <button type="submit" onClick={formSubmit}>Register</button>
           
                    <p className="login-link">
                        Already have an account?{" "}
                        <span onClick={() => navigate("/login")}>Login</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
