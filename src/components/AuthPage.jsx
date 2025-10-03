import React from "react";
import { Outlet, Link } from "react-router-dom";

const AuthPage = () => {
  return (
    <div className="authDiv">
      <h1 style={{ color: "white" }}>QUIZEE</h1>
      <div className="authToggle">
        <Link to="/signup">
          <button>Signup</button>
        </Link>
        <Link to="/login">
          <button>Login</button>
        </Link>
      </div>
      <Outlet />
    </div>
  );
};

export default AuthPage;
