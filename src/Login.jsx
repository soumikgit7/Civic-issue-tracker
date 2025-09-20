import React, { useState } from "react";

export default function Login({ onLogin }) {
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email || !name) return alert("Please fill in all fields");
        // Fake login: pass user data to parent
        onLogin({ name, email });
    };

    return (
        <div style={{ maxWidth: "300px", margin: "50px auto", textAlign: "center" }}>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={inputStyle}
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={inputStyle}
                />
                <button type="submit" style={buttonStyle}>
                    Login
                </button>
            </form>
        </div>
    );
}

const inputStyle = {
    display: "block",
    width: "100%",
    margin: "10px 0",
    padding: "8px",
    border: "1px solid #ccc",
    borderRadius: "4px",
};

const buttonStyle = {
    width: "100%",
    padding: "10px",
    backgroundColor: "#0077cc",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
};
