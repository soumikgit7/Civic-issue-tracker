import React from "react";
import './App.css';

export default function Navbar({ onNavClick, user }) {
    return (
        <nav className="navbar">
            {/* Left side - Nav Links */}
            <div className="nav-links">
                <button onClick={() => onNavClick("home")}>Home</button>
                <button onClick={() => onNavClick("status")}>Check Status</button>
                <button onClick={() => onNavClick("report")}>Report a Problem</button>
                <button onClick={() => onNavClick("helpline")}>Helpline Numbers</button>
            </div>

            {/* Right side - Account */}
            <div
                className="account"
                onClick={() => onNavClick(user ? "account" : "login")}
                style={{ cursor: "pointer" }}
            >
                <img src="https://via.placeholder.com/40" alt="avatar" />
                <span>{user ? user.name : "Your Account"}</span>
            </div>
        </nav>
    );
}
