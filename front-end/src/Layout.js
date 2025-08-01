import React from "react";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign:"center",
        flexDirection: "column",
        height: "80vh",
      }}
    >
      <h1>My App</h1>
      <Outlet />
      <h2>Footer</h2>
    </div>
  );
};

export default Layout;
