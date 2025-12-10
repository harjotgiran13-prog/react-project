import React from "react";

function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© 2025 My React Website</p>
    </footer>
  );
}

const styles = {
  footer: {
    background:"#D6E5BD",
    padding: "10px",
    marginTop: "20px",
    textAlign: "center"
  }
};

export default Footer;
