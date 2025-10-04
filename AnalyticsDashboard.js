import React from "react";
import "../styles.css";

function AnalyticsDashboard() {
    return (
        <div className="analytics-container">
            <h2>Premium Analytics Dashboard</h2>
            <p className="analytics-subtext">
                Track your engagement, community impact, and activity insights.
            </p>

            <div className="analytics-grid">
                <div className="analytics-card">
                    <h3>1,247</h3>
                    <p>Active Subscribers</p>
                </div>
                <div className="analytics-card">
                    <h3>4.8 hrs</h3>
                    <p>Avg. Reading Time</p>
                </div>
                <div className="analytics-card">
                    <h3>92%</h3>
                    <p>Engagement Rate</p>
                </div>
            </div>
        </div>
    );
}

export default AnalyticsDashboard;
