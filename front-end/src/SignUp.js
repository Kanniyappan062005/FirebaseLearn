import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import auth from "./config";

const SignUp = () => {
  const [user, setUser] = useState();
  const [pass, setPass] = useState();
  const navigate = useNavigate()

  const handleSignUp = () => {
    createUserWithEmailAndPassword( auth ,user, pass);
    console.log("User Registered!");
    navigate("/login")
  };

  return (
    <div>
      <h1>SignUp</h1>
      <input
        type="email"
        placeholder="Enter Email"
        onChange={(e) => setUser(e.target.value)}
      />{" "}
      <br />
      <input
        type="password"
        placeholder="Enter Password"
        onChange={(e) => setPass(e.target.value)}
      />{" "}
      <br />
      <button onClick={handleSignUp}>signup</button> <br /> <br />
      <Link to="/login">Login</Link>
    </div>
  );
};

export default SignUp;
