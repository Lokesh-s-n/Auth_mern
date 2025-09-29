import React, { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
const { user, logout } = useContext(AuthContext);
const navigate = useNavigate();

const handleLogout = () => {
logout();
navigate("/login");
};

return ( <div className="dashboard"> <header className="dashboard-header"> <h2 className="logo">MyApp</h2> <button className="btn-logout" onClick={handleLogout}>
Logout </button> </header>

```
  <main className="dashboard-content">
    <div className="card profile-card">
      <h3>Welcome back, {user?.name} 👋</h3>
      <p>Email: {user?.email}</p>
    </div>

    <div className="stats-grid">
      <div className="stat-card">
        <h4>Projects</h4>
        <p>12</p>
      </div>
      <div className="stat-card">
        <h4>Tasks Completed</h4>
        <p>87%</p>
      </div>
      <div className="stat-card">
        <h4>Messages</h4>
        <p>5</p>
      </div>
    </div>
  </main>
</div>


);
}
