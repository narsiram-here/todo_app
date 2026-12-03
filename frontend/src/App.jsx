import React, { useState } from "react";
import "../src/App.css";
import Sidebar from "./component/SideBar.jsx";
import Dashboard from "./component/Dashboard.jsx";
// import Header from "./component/header.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";

const App = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isloggedIn, setloggedIn] = useState(
    () => localStorage.getItem("isloggedIn") == "true",
  );

  const [authPage, setAuthPage] = useState("login");

  const handleLogin = () => {
    localStorage.setItem("isloggedIn", "true");
    setloggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("isloggedIn");
    setloggedIn(false);
  };

  if (!isloggedIn) {
    if (authPage == "login") {
      return (
        <Login onlogin={handleLogin} onSignup={() => setAuthPage("signup")} />
      );
    }

    return (
      <Signup onSignup={handleLogin} onlogin={() => setAuthPage("login")} />
    );
  }

  return (
    <>
      <main>
        <aside>
          <Sidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onLogout={handleLogout}
          />
        </aside>
        <section className="dashboard-body">
          {activeTab === "dashboard" && <Dashboard />}
          {activeTab === "tasklists" && <Tasklist />}
        </section>
      </main>
    </>
  );
};

export default App;
