import React from "react";

// Destructure the actual keys passed to the component
const Gridcard = ({ icon, title, head, des, color }) => {
  return (
    <div className="grid-card">
      <div className={`grid-icon ${color}`}>{icon}</div>
      <div>
        <p>{title}</p>
        <h4>{head}</h4>
        <p>{des}</p>
      </div>
    </div>
  );
};

export default Gridcard;