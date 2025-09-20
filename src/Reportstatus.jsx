export default function CheckStatus({ reports = [], onEdit }) {
    return (
        <div className="check-status">
            <h2>Your Submitted Reports</h2>
            {reports.length === 0 ? (
                <p>No reports submitted yet.</p>
            ) : (
                <ul>
                    {reports.map((report) => (
                        <li key={report.id} className={`report ${report.status?.toLowerCase() || ''}`}>
                            {report.image && <img src={report.image} alt={report.title || 'Report Image'} width="100" />}
                            <div>
                                <h3>{report.title || 'No Title'}</h3>
                                <p>Location: {report.location || 'Unknown'}</p>
                                <p>Date: {report.date || 'Unknown'}</p>
                                <p>Status: <strong>{report.status || 'Pending'}</strong></p>
                                <p>Upvotes: {report.upvotes || 0}</p>
                                <button onClick={() => onEdit(report.id)}>✏ Edit</button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
