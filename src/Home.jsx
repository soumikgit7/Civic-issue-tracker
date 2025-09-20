import React from "react";

export default function HomeFeed({ reports, onUpvote, onEdit }) {
    return (
        <div className="homefeed">
            <h2>Local Issues</h2>
            {reports.length === 0 && <p>No issues reported in your area.</p>}
            <ul>
                {reports.map((post) => (
                    <li key={post.id} className={`post ${post.status?.toLowerCase() || ''}`}>
                        <div>
                            <h3>Problem:{post.title.toUpperCase()}</h3>
                            {post.image && <img src={post.image} width="100" alt={post.title} />}
                            <p><strong>Location:</strong> {post.location}</p>
                            <p><strong>Status:</strong> {post.status}</p>
                            <p><strong>Date:</strong> {post.date}</p>
                        </div>
                        <div className="post-actions">
                            <button className="upvote-btn" onClick={() => onUpvote(post.id)}>
                                ⬆ {post.upvotes || 0}
                            </button>
                            <button className="edit-btn" onClick={() => onEdit(post.id)}>✏ Edit</button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
