import React, { useEffect, useState } from "react";
import "../src/App.css";
import Sidebar from "./component/SideBar.jsx";
import Dashboard from "./component/Dashboard.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Notification from "./component/Notification.jsx";

const App = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [notification, setNotification] = useState(null);
  const [isloggedIn, setloggedIn] = useState(
    () => localStorage.getItem("isloggedIn") == "true",
  );

  const [authPage, setAuthPage] = useState("login");

  useEffect(() => {
    if (!notification) return undefined;

    const timeoutId = setTimeout(() => setNotification(null), 4000);
    return () => clearTimeout(timeoutId);
  }, [notification]);

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
  };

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
        <>
          <Notification notification={notification} />
          <Login
            onlogin={() => {
              handleLogin();
              showNotification("Login successful");
            }}
            onSignup={() => setAuthPage("signup")}
          />
        </>
      );
    }

    return (
      <>
        <Notification notification={notification} />
        <Signup
          onSignup={() => {
            handleLogin();
            showNotification("Account created successfully");
          }}
          onlogin={() => setAuthPage("login")}
        />
      </>
    );
  }

  return (
    <>
      <Notification notification={notification} />
      <main>
        <aside>
          <Sidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onLogout={handleLogout}
          />
        </aside>
        <section className="dashboard-body">
          {activeTab === "dashboard" && (
            <Dashboard notify={showNotification} />
          )}
          {activeTab === "tasklists" && <Tasklist />}
        </section>
      </main>
    </>
  );
};

export default App;
