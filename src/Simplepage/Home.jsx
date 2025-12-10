import React from "react";

function Home() {
  const welcomeMessage = "Welcome to my first React website!";
  const name = "Harjot kaur";

  return (
    <div style={styles.container}>
      <h2>{welcomeMessage}</h2>
      <p>Created by: {name}</p>
    
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    textAlign: "center"
  }
};

export default Home;
