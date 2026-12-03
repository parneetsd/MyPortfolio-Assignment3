import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

import Home from "./Home";
import About from "./About";
import Projects from "./Projects";
import Education from "./Education";
import Services from "./Services";
import Contact from "./Contact";

import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import SignOut from "./pages/SignOut";

function App() {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const name = localStorage.getItem("name");

    return (
        <BrowserRouter>
            <div className="App">
                <nav>
                    <h2 className="logo">
                        <span>PD</span> | My Portfolio
                    </h2>

                    <Link to="/">Home</Link>
                    <Link to="/about">About Me</Link>
                    <Link to="/projects">Projects</Link>
                    <Link to="/education">Education</Link>
                    <Link to="/services">Services</Link>
                    <Link to="/contact">Contact Me</Link>

                    {!token ? (
                        <>
                            <Link to="/signup">Sign Up</Link>
                            <Link to="/signin">Sign In</Link>
                        </>
                    ) : (
                        <Link to="/signout">Sign Out</Link>
                    )}

                    {token && (
                        <p className="login-info">
                            Welcome, {name} ({role})
                        </p>
                    )}
                </nav>

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/education" element={<Education />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/contact" element={<Contact />} />

                    <Route path="/signup" element={<SignUp />} />
                    <Route path="/signin" element={<SignIn />} />
                    <Route path="/signout" element={<SignOut />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;