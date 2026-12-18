import React from "react";
import "../styles/notification.css";

const Notification = ({ notification }) => {
  if (!notification) return null;

  return (
    <div
      className={`notification notification-${notification.type}`}
      role={notification.type === "error" ? "alert" : "status"}
      aria-live={notification.type === "error" ? "assertive" : "polite"}
    >
      {notification.message}
    </div>
  );
};

export default Notification;
