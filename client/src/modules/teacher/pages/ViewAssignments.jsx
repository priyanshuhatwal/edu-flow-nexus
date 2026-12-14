import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../../api/axiosInstance";
import AppLayout from "../../../shared/layout/AppLayout";

const ViewSingleAssignment = () => {
  const { id } = useParams();

  const [assignment, setAssignment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAssignment = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await api.get(`/assingment/${id}`);
      setAssignment(res.data.data);
    } catch (err) {
      console.error("Fetch single assignment error:", err);
      setError(err.response?.data?.message || "Failed to load assignment.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchAssignment();
    }
  }, [id]);

  // Premium Date Formatter
  const formatDateTime = (dateString) => {
    const options = {
      weekday: 'short', year: 'numeric', month: 'short',
      day: 'numeric', hour: '2-digit', minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  if (loading) {
    return (
      <div className="page-wrapper center-content">
        <div className="loader"></div>
        <p className="loading-text">Loading assignment details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-wrapper center-content">
        <div className="error-card">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
          <h2>Oops! Something went wrong</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!assignment) {
    return <div className="page-wrapper center-content">Assignment not found.</div>;
  }

  return (
    <AppLayout>
      <div className="page-wrapper">
        <div className="premium-card">

          {/* Card Header */}
          <div className="card-header">
            <div>
              <span className={`status-badge ${assignment.isPublished ? "badge-published" : "badge-draft"}`}>
                {assignment.isPublished ? "Live / Published" : "Draft Mode"}
              </span>
              <h1 className="assignment-title">{assignment.title}</h1>
            </div>
          </div>

          {/* Quick Stats Banner */}
          <div className="stats-banner">
            <div className="stat-item">
              <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
              <div className="stat-content">
                <span className="stat-label">Subject</span>
                <span className="stat-value">{assignment.subject}</span>
              </div>
            </div>

            <div className="stat-item">
              <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
              <div className="stat-content">
                <span className="stat-label">Class Grade</span>
                <span className="stat-value">{assignment.classGrade}</span>
              </div>
            </div>

            <div className="stat-item">
              <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              <div className="stat-content">
                <span className="stat-label">Total Marks</span>
                <span className="stat-value">{assignment.totalMarks} Points</span>
              </div>
            </div>

            <div className="stat-item highlight-stat">
              <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              <div className="stat-content">
                <span className="stat-label">Due Date</span>
                <span className="stat-value">{formatDateTime(assignment.dueDate)}</span>
              </div>
            </div>
          </div>

          {/* Body Content */}
          <div className="card-body">
            {assignment.description && assignment.description.trim() !== "" && (
              <div className="content-section">
                <h3 className="section-title">Overview</h3>
                <p className="body-text">{assignment.description}</p>
              </div>
            )}

            {assignment.instructions && assignment.instructions.trim() !== "" && (
              <div className="content-section instructions-box">
                <div className="instructions-header">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
                  <h3 className="section-title" style={{ margin: 0 }}>Instructions</h3>
                </div>
                <p className="body-text">{assignment.instructions}</p>
              </div>
            )}

            {/* Attachment UI */}
            {assignment.attachment && assignment.attachment.fileUrl && (
              <div className="content-section">
                <h3 className="section-title">Attached Resources</h3>
                <a
                  href={`http://localhost:8000${assignment.attachment.fileUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="file-card"
                >
                  <div className="file-icon-wrapper">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                  </div>
                  <div className="file-details">
                    <span className="file-name">View Assignment Document</span>
                    <span className="file-hint">Click to open in new tab</span>
                  </div>
                </a>
              </div>
            )}
          </div>

          {/* System Metadata Footer */}
          <div className="card-footer">
            <div className="meta-info">
              <span><strong>ID:</strong> {assignment._id}</span>
              <span className="dot-separator">•</span>
              <span><strong>Author:</strong> {assignment.createdBy}</span>
            </div>
          </div>
        </div>

        <style>{`
        /* Global & Layout Styles */
        .page-wrapper {
          min-height: 100vh;
          background-color: #f8fafc;
          padding: 40px 20px;
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
          color: #0f172a;
        }

        .center-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        /* Card Styles */
        .premium-card {
          max-width: 900px;
          margin: 0 auto;
          background: #ffffff;
          border-radius: 16px;
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.01);
          border: 1px solid #e2e8f0;
          overflow: hidden;
        }

        /* Header */
        .card-header {
          padding: 32px 32px 24px 32px;
          border-bottom: 1px solid #f1f5f9;
        }

        .assignment-title {
          margin: 12px 0 0 0;
          font-size: 28px;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #0f172a;
        }

        /* Badges */
        .status-badge {
          display: inline-block;
          padding: 6px 14px;
          border-radius: 9999px;
          font-size: 13px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .badge-published {
          background-color: #ecfdf5;
          color: #059669;
          border: 1px solid #a7f3d0;
        }

        .badge-draft {
          background-color: #fffbeb;
          color: #d97706;
          border: 1px solid #fde68a;
        }

        /* Stats Banner */
        .stats-banner {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          background-color: #f8fafc;
          border-bottom: 1px solid #e2e8f0;
        }

        .stat-item {
          padding: 20px 32px;
          display: flex;
          align-items: center;
          gap: 16px;
          border-right: 1px solid #e2e8f0;
        }
        
        .stat-item:last-child {
          border-right: none;
        }

        .highlight-stat {
          background-color: #eff6ff;
        }

        .stat-icon {
          width: 24px;
          height: 24px;
          color: #64748b;
        }

        .highlight-stat .stat-icon {
          color: #3b82f6;
        }

        .stat-content {
          display: flex;
          flex-direction: column;
        }

        .stat-label {
          font-size: 13px;
          font-weight: 500;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.02em;
          margin-bottom: 4px;
        }

        .stat-value {
          font-size: 15px;
          font-weight: 600;
          color: #0f172a;
        }

        .highlight-stat .stat-value {
          color: #1d4ed8;
        }

        /* Body & Content */
        .card-body {
          padding: 32px;
        }

        .content-section {
          margin-bottom: 32px;
        }
        
        .content-section:last-child {
          margin-bottom: 0;
        }

        .section-title {
          font-size: 18px;
          font-weight: 600;
          color: #1e293b;
          margin: 0 0 12px 0;
        }

        .body-text {
          font-size: 16px;
          line-height: 1.7;
          color: #475569;
          margin: 0;
          white-space: pre-wrap;
        }

        /* Instructions Box */
        .instructions-box {
          background-color: #f8fafc;
          border: 1px solid #e2e8f0;
          border-left: 4px solid #3b82f6;
          border-radius: 8px;
          padding: 24px;
        }

        .instructions-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
          color: #3b82f6;
        }

        /* File Attachment Card */
        .file-card {
          display: inline-flex;
          align-items: center;
          gap: 16px;
          padding: 16px 24px;
          background-color: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 12px;
          text-decoration: none;
          transition: all 0.2s ease;
          box-shadow: 0 1px 2px rgba(0,0,0,0.05);
        }

        .file-card:hover {
          border-color: #94a3b8;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
          transform: translateY(-1px);
        }

        .file-icon-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          background-color: #eff6ff;
          color: #3b82f6;
          border-radius: 8px;
        }

        .file-details {
          display: flex;
          flex-direction: column;
        }

        .file-name {
          font-weight: 600;
          color: #0f172a;
          font-size: 15px;
        }

        .file-hint {
          font-size: 13px;
          color: #64748b;
          margin-top: 2px;
        }

        /* Footer */
        .card-footer {
          padding: 16px 32px;
          background-color: #f8fafc;
          border-top: 1px solid #e2e8f0;
        }

        .meta-info {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 12px;
          color: #94a3b8;
        }

        .dot-separator {
          color: #cbd5e1;
        }

        /* Loading & Error States */
        .loader {
          border: 3px solid #f3f3f3;
          border-radius: 50%;
          border-top: 3px solid #3b82f6;
          width: 40px;
          height: 40px;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .loading-text {
          margin-top: 16px;
          color: #64748b;
          font-weight: 500;
        }

        .error-card {
          text-align: center;
          background: #fef2f2;
          color: #991b1b;
          padding: 40px;
          border-radius: 12px;
          border: 1px solid #fecaca;
        }

        .error-card h2 {
          margin: 16px 0 8px 0;
          font-size: 20px;
        }
        
        .error-card p {
          margin: 0;
          color: #b91c1c;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .stats-banner {
            grid-template-columns: 1fr 1fr;
          }
          .stat-item {
            border-bottom: 1px solid #e2e8f0;
          }
          .stat-item:nth-child(even) {
            border-right: none;
          }
        }

        @media (max-width: 480px) {
          .stats-banner {
            grid-template-columns: 1fr;
          }
          .stat-item {
            border-right: none;
          }
        }
      `}</style>
      </div>
    </AppLayout>
  );
};

export default ViewSingleAssignment;