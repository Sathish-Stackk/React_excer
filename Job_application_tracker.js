
import React, { useState } from "react";

function JobTracker() {
  const [company, setCompany] = useState("");
  const [jobs, setJobs] = useState([]);

  const addJob = () => {
    if (!company.trim()) return;

    setJobs(prev => [
      ...prev,
      {
        id: Date.now(),
        company,
        status: "Applied"
      }
    ]);

    setCompany("");
  };

  const updateStatus = id => {
    setJobs(prev =>
      prev.map(job =>
        job.id === id
          ? {
              ...job,
              status:
                job.status === "Applied"
                  ? "Interview"
                  : job.status === "Interview"
                  ? "Selected"
                  : "Applied"
            }
          : job
      )
    );
  };

  const deleteJob = id => {
    setJobs(prev => prev.filter(job => job.id !== id));
  };

  return (
    <div>
      <h2>Job Application Tracker</h2>

      <input
        value={company}
        onChange={e => setCompany(e.target.value)}
        placeholder="Company name"
      />

      <button onClick={addJob}>Add Application</button>

      {jobs.map(job => (
        <div key={job.id}>
          <h3>{job.company}</h3>
          <p>Status: {job.status}</p>

          <button onClick={() => updateStatus(job.id)}>
            Update Status
          </button>

          <button onClick={() => deleteJob(job.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default JobTracker;
