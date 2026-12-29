
import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">

      <header>
        <h1>LearnHub</h1>
        <p>Learning Management System</p>
      </header>

      <nav>
        <a href="#">Home</a>
        <a href="#">Dashboard</a>
        <a href="#">Courses</a>
        <a href="#">About</a>
      </nav>

      <main>
        <div className="welcome-card">
          <h2>Welcome to LearnHub!</h2>

          <p>
            Hello Student! Welcome to your
            Learning Management System.
          </p>

          <p>
            Learn new skills, improve your knowledge
            and achieve your goals.
          </p>

          <button>Get Started</button>
        </div>
      </main>

    </div>
  );
}

export default App;
