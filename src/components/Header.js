import React from "react";

// simple reusable component, takes the title as a prop
function Header(props) {
  // inline styling example - just the title color/weight
  const titleStyle = {
    color: "#2c3e50",
    fontWeight: "bold",
  };

  return (
    <header className="p-4 mb-4 bg-light rounded-3 text-center">
      <h1 style={titleStyle}>{props.title}</h1>
      <p className="text-muted mb-0">{props.subtitle}</p>
    </header>
  );
}

export default Header;
