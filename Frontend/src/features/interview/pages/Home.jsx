import { useState, useRef } from "react";
import "../style/home.scss";
import { useInterview } from "../hooks/useInterview";
import { useNavigate } from "react-router";

const Home = () => {
  const { loading, generateReport, reports } = useInterview();
  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const resumeInputRef = useRef();

  const navigate = useNavigate();

  const handleGenerateReport = async () => {
    const resumeFile = resumeInputRef.current.files[0]
    const data = await generateReport({
      jobDescription,
      selfDescription,
      resumeFile
    })

    if (!data || !data._id) {
      return;
    }

    navigate(`/interview/${data._id}`);
  }

  if (loading) {
    return (
      <main className="loading-screen">
        <h1>Loading your interview plan...</h1>
      </main>
    );
  }

  return (
    <main className="home">
      <section className="hero">
        <div className="hero-content">
          {/* <p className="kicker">Elite Interview Intelligence</p> */}
          <h1>Create Your Custom Interview Plan</h1>
          <p className="subtext">
            Build role-specific coaching, practical STAR prompts, and
            confidence-focused answers from your job description and career
            context.
          </p>
        </div>
      </section>

      <section className="report-grid">
        <div className="card job-card">
          <div className="card-head">
            <div>
              <p className="card-title">Job Description</p>
              <p className="card-label">Required</p>
            </div>
          </div>
          <p className="card-copy">
            Paste the full JD text to identify core competencies, behavioral
            markers, and leadership signals.
          </p>
          <textarea
            onChange={(e) => {
              setJobDescription(e.target.value);
            }}
            placeholder="Paste the Job Description here..."
          />
        </div>

        <div className="card profile-card">
          <div className="card-head">
            <div>
              <p className="card-title">Resume & Self Description</p>
            </div>
          </div>

          <div className="upload-box">
            <p className="upload-title">Master Resume</p>
            <label className="upload-btn" htmlFor="resume">
              Upload Professional CV
            </label>
            <input
              ref={resumeInputRef}
              id="resume"
              type="file"
              hidden
              accept=".pdf,.doc,.docx"
            />
            <small className="hint">PDF, DOCX (Max 10MB)</small>
          </div>

          <div className="context">
            <p className="upload-title">Professional Context</p>
            <textarea
              onChange={(e) => {
                setSelfDescription(e.target.value);
              }}
              placeholder="Tell us about your key achievements or strengths..."
            />
          </div>
        </div>
      </section>

      <section className="insight-row">
        <div className="insight-card">
          <p className="insight-title">✨ Architect Insights</p>
          <ul>
            <li>AI scans 15+ behavioral indicators matching the JD.</li>
            <li>
              Generates custom STAR scenario prompts and confident talking
              points.
            </li>
          </ul>
        </div>

        <div className="actions-row">
          <div className="credits">
            Credits remaining <strong>12 / 15</strong>
          </div>
          <button
            onClick={handleGenerateReport}
            className="button primary-action"
          >
            Generate Interview Report
          </button>
        </div>
      </section>

      {/* Recent Reports List */}
      {reports.length > 0 && (
        <section className="recent-reports">
          <h2>My Recent Interview Plans</h2>
          <ul className="reports-list">
            {reports.map((report) => (
              <li
                key={report._id}
                className="report-item"
                onClick={() => navigate(`/interview/${report._id}`)}
              >
                <h3>{report.title || "Untitled Position"}</h3>
                <p className="report-meta">
                  Generated on {new Date(report.createdAt).toLocaleDateString()}
                </p>
                <p
                  className={`match-score ${report.matchScore >= 80 ? "score--high" : report.matchScore >= 60 ? "score--mid" : "score--low"}`}
                >
                  Match Score: {report.matchScore}%
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
};

export default Home;
