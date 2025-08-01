import { signOut } from "firebase/auth";
import React from "react";
import auth from "./config";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  function handleLogout() {
    signOut(auth).then(() => {
      console.log("Logout Sucessfull!");
      navigate("/login");
    });
  }
  return (
    <div>
      <h1 style={{ fontSize: "50px" }}>Landing</h1>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Landing;
