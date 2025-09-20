import React, { useState } from "react";
import Navbar from "./navbar";            // Capitalization must match file name
import HomeFeed from "./Home";
import HelplineNumbers from "./Helpline";
import ReportProblem from "./reportproblem";
import Login from "./Login";
import CheckStatus from "./Reportstatus"
import AccountDetails from "./Accountdetails";
// Match file name exactly

export default function App() {
    const [page, setPage] = useState("home");
    const [user, setUser] = useState(null);
    const [reports, setReports] = useState([]);
    const [editingReport, setEditingReport] = useState(null);

    const handleLogin = (userData) => {
        setUser(userData);
        setPage("account");
    };

    const handleNewReport = (report) => {
        if (editingReport) {
            // Update existing report
            setReports((prev) =>
                prev.map((r) => (r.id === editingReport.id ? { ...report, id: r.id } : r))
            );
            setEditingReport(null);
        } else {
            // Add new report with unique ID
            setReports((prev) => [...prev, { ...report, id: Date.now(), upvotes: 0 }]);
        }
        setPage("status");
    };

    const handleEditReport = (id) => {
        const reportToEdit = reports.find((r) => r.id === id);
        setEditingReport(reportToEdit);
        setPage("report");
    };

    const handleUpvote = (id) => {
        setReports((prev) =>
            prev.map((r) => (r.id === id ? { ...r, upvotes: (r.upvotes || 0) + 1 } : r))
        );
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar onNavClick={setPage} user={user} />

            {page === "home" && <HomeFeed reports={reports} onUpvote={handleUpvote} />}
            {page === "status" && <CheckStatus reports={reports} onEdit={handleEditReport} />}
            {page === "report" && (
                <ReportProblem onSubmitReport={handleNewReport} editingReport={editingReport} />
            )}
            {page === "helpline" && <HelplineNumbers />}
            {page === "login" && <Login onLogin={handleLogin} />}
            {page === "account" && user && <AccountDetails user={user} />}
        </div>
    );
}

