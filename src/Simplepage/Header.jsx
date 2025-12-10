import React from "react";

function Header() {
  return (
    <header style={styles.header}>
      <h1>My Simple React Website</h1>
    </header>
  );
}

const styles = {
  header: {
    background: "#FFDAB4",
    padding: "15px",
    color: "black",
    textAlign: "center"
  }
};

export default Header;
