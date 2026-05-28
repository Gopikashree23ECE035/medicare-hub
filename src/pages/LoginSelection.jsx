import React from "react";
import { useNavigate } from "react-router-dom";

const LoginSelection = () => {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Select Your Role</h2>
      <button onClick={() => navigate("/login?role=patient")}>Login as Patient</button>
      <button onClick={() => navigate("/login?role=doctor")}>Login as Doctor</button>
    </div>
  );
};

export default LoginSelection;
