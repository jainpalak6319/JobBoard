import React from 'react';
import './JobCard.css'; // Make sure to import the CSS file

const JobCard = ({ job }) => {
  const formattedDate = new Date(job.time * 1000).toLocaleString();

  return (
    <div className="job-card">
      {job.url ? (
        <a
          href={job.url}
          target="_blank"
          rel="noopener noreferrer"
          className="job-title"
        >
          {job.title}
        </a>
      ) : (
        <p className="job-title">{job.title}</p>
      )}
      <p className="job-info">
        Posted by <strong>{job.by}</strong> • <span>{formattedDate}</span>
      </p>
    </div>
  );
};

export default JobCard;
