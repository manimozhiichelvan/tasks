import { Routes, Route, Link, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./pages/Home";
import AddTask from "./pages/AddTask";
import Tasks from "./pages/Tasks";
import About from "./pages/About";
import Login from "./pages/Login";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  useEffect(() => {
    localStorage.setItem("isLoggedIn", isLoggedIn);
  }, [isLoggedIn]);

  const logout = () => {
    setIsLoggedIn(false);
  };

  return (
    <div>
      <nav>
        <Link to="/">Home</Link>
        {isLoggedIn && <Link to="/tasks">Tasks</Link>}
        {isLoggedIn && <Link to="/add">Add Task</Link>}
        <Link to="/about">About</Link>

        {isLoggedIn ? (
          <button onClick={logout} style={{ marginLeft: "20px" }}>
            Logout
          </button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route
          path="/login"
          element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />
        <Route
          path="/tasks"
          element={isLoggedIn ? <Tasks /> : <Navigate to="/login" />}
        />
        <Route
          path="/add"
          element={isLoggedIn ? <AddTask /> : <Navigate to="/login" />}
        />
      </Routes>
    </div>
  );
}

export default App;