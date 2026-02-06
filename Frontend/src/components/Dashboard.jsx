import React from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const Navigate = useNavigate();

  const logoutHandler = () => {
    localStorage.removeItem("user");
    Navigate("/");
  };

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div>
      <h1>Welcome {user.name}</h1>
      <img style={{ borderRadius: "100px" }} src={user.image} alt="" />
      <h4>{user.email}</h4>
      <button onClick={() => logoutHandler()}>Logout</button>
    </div>
  );
}

export default Dashboard;
