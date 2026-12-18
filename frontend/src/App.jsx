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
  const [redirectAfterAuth, setRedirectAfterAuth] = useState(false);
  const [isloggedIn, setloggedIn] = useState(
    () => localStorage.getItem("isloggedIn") == "true",
  );

  const [authPage, setAuthPage] = useState("login");

  useEffect(() => {
    if (!notification) return undefined;

    const timeoutId = setTimeout(() => setNotification(null), 4000);
    return () => clearTimeout(timeoutId);
  }, [notification]);

  useEffect(() => {
    if (!redirectAfterAuth) return undefined;

    const timeoutId = setTimeout(() => {
      localStorage.setItem("isloggedIn", "true");
      setloggedIn(true);
      setNotification(null);
      setRedirectAfterAuth(false);
    }, 2500);

    return () => clearTimeout(timeoutId);
  }, [redirectAfterAuth]);

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
  };

  const handleAuthSuccess = (message) => {
    showNotification(message);
    setRedirectAfterAuth(true);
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
            onlogin={() => handleAuthSuccess("Login successful")}
            onSignup={() => setAuthPage("signup")}
            onError={(message) => showNotification(message, "error")}
          />
        </>
      );
    }

    return (
      <>
        <Notification notification={notification} />
        <Signup
          onSignup={() => handleAuthSuccess("Account created successfully")}
          onlogin={() => setAuthPage("login")}
          onError={(message) => showNotification(message, "error")}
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
          {activeTab === "dashboard" && <Dashboard notify={showNotification} />}
          {activeTab === "tasklists" && <Tasklist />}
        </section>
      </main>
    </>
  );
};

export default App;
