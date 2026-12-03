import React from "react";
// import "../styles/head.css";
import "../styles/head.css"

function Header() {
  return (
    <>
      <header className="head">
        <h1>Hello,</h1>
        <input type="text" placeholder="Search task..." />
      </header>
    </>
  );
}

export default Header;
