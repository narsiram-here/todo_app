import React, { useState } from "react";
import "../styles/sidebar.css";
import { FaListUl } from "react-icons/fa6";
import { FiHome } from "react-icons/fi";
import { IoExitOutline } from "react-icons/io5";

const Sidebar = ({ activeTab, setActiveTab, onLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const selectTab = (tab) => {
    setActiveTab(tab);
    setMenuOpen(false);
  };

  const handleLogout = () => {
    setMenuOpen(false);
    onLogout();
  };

  return (
    <div className={`sidebar-section ${menuOpen ? "menu-open" : ""}`}>
      <div className="sidebar-header">
        <div className="logo">Taskly</div>

        <label className="burger" htmlFor="sidebar-burger">
          <input
            type="checkbox"
            id="sidebar-burger"
            checked={menuOpen}
            onChange={(event) => setMenuOpen(event.target.checked)}
            aria-label="Toggle sidebar menu"
          />
          <span />
          <span />
          <span />
        </label>
      </div>

      <div className="sidebar-btn">
        <button className="items" onClick={() => selectTab("dashboard")}>
          <FiHome className="sidebar-icon" aria-hidden="true" />
          Dashboard
        </button>

        <button className="items" onClick={() => selectTab("tasklists")}>
          <FaListUl className="sidebar-icon" aria-hidden="true" />
          All Tasks
        </button>
      </div>

      <button className="logout-btn" onClick={handleLogout}>
        Log out
        <IoExitOutline size={30} aria-hidden="true" />
      </button>
    </div>
  );
};

export default Sidebar;
