import React, { useState } from "react";


// ✅ Common helplines: always shown
const commonHelplines = {
    Police: "100",
    Fire: "101",
    Ambulance: "102 / 108",
    "Women Helpline": "1091",
    "Child Helpline": "1098",
    "Disaster Management": "108",
};

// 📌 Local helpline data
const localHelplineData = {
    "West Bengal": {
        Kolkata: {
            SaltLake: {
                Municipal: "1800-345-3210",
                Electrical: "033-2222-4444",
                Water: "033-5555-6666",
                Waste: "033-7777-8888",
            },
            Howrah: {
                Municipal: "1800-200-4567",
                Electrical: "033-2223-1234",
                Water: "033-5555-1111",
                Waste: "033-9999-0000",
            },
        },
    },
    Maharashtra: {
        Mumbai: {
            Andheri: {
                Municipal: "022-2262-0000",
                Electrical: "022-2222-5555",
                Water: "022-1111-4444",
                Waste: "022-3333-6666",
            },
            Dadar: {
                Municipal: "022-2422-1234",
                Electrical: "022-4444-7777",
                Water: "022-8888-5555",
                Waste: "022-9999-2222",
            },
        },
    },
};

export default function HelplineNumbers() {
    const [state, setState] = useState("");
    const [city, setCity] = useState("");
    const [locality, setLocality] = useState("");

    const states = Object.keys(localHelplineData);
    const cities = state ? Object.keys(localHelplineData[state]) : [];
    const localities = city ? Object.keys(localHelplineData[state][city]) : [];
    const localNumbers =
        locality && localHelplineData[state]?.[city]?.[locality];

    return (
        <div className="helpline-container">
            <h2>Find Local Helpline Numbers</h2>

            {/* Dropdowns */}
            <select
                value={state}
                onChange={(e) => {
                    setState(e.target.value);
                    setCity("");
                    setLocality("");
                }}
            >
                <option value="">Select State</option>
                {states.map((s) => (
                    <option key={s} value={s}>{s}</option>
                ))}
            </select>

            {state && (
                <select
                    value={city}
                    onChange={(e) => {
                        setCity(e.target.value);
                        setLocality("");
                    }}
                >
                    <option value="">Select City</option>
                    {cities.map((c) => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>
            )}

            {city && (
                <select value={locality} onChange={(e) => setLocality(e.target.value)}>
                    <option value="">Select Locality</option>
                    {localities.map((l) => (
                        <option key={l} value={l}>{l}</option>
                    ))}
                </select>
            )}

            <div className="helpline-sections">
                {/* Common Helplines */}
                <div className="common-helplines">
                    <h3>Common Helplines</h3>
                    <ul>
                        {Object.entries(commonHelplines).map(([service, number]) => (
                            <li key={service}>
                                <strong>{service}:</strong> {number}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Local Helplines */}
                <div className="local-helplines">
                    <h3>Local Services</h3>
                    {localNumbers ? (
                        <ul>
                            {Object.entries(localNumbers).map(([service, number]) => (
                                <li key={service}>
                                    <strong>{service}:</strong> {number}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>Select a locality to view local numbers.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
