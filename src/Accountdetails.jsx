import React from "react";

export default function AccountDetails({ user }) {
    return (
        <div style={{ textAlign: "center", marginTop: "40px" }}>
            <h2>Welcome, {user.name}!</h2>
            <p>Email: {user.email}</p>
        </div>
    );
}
