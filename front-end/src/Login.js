import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import auth from "./config";

const Login = () => {
  const [user, setUser] = useState();
  const [pass, setPass] = useState();
  const navigate = useNavigate();

  useEffect(() => {
    auth.onAuthStateChanged((user) => {
      if (user) {
        console.log("Logged In");
        navigate("/landing");
      } else {
        console.log("Logged Out");
      }
    });
  }, []);

  const handleLogin = () => {
    signInWithEmailAndPassword(auth, user, pass)
      .then(() => {
        console.log("Login Sucessful!");
        navigate("/landing");
      })
      .catch(() => {
        console.log("Login Failed!");
      });
  };

  return (
    <div>
      <h1>Login</h1>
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
      <button onClick={handleLogin}>login</button>
      <br /> <br />
      <Link to="/signup">SignUp</Link>
    </div>
  );
};

export default Login;
