import React, { useEffect, useState } from 'react';
import JobCard from './components/JobCard';
import Loader from './components/Loader';

const JOBS_API = 'https://hacker-news.firebaseio.com/v0/jobstories.json';

const App = () => {
  const [jobIds, setJobIds] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);

  const JOBS_PER_PAGE = 6;

  useEffect(() => {
    const fetchJobIds = async () => {
      try {
        setLoading(true);
        const res = await fetch(JOBS_API);
        const data = await res.json();
        setJobIds(data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching job IDs:', err);
      }
    };
    fetchJobIds();
  }, []);

  useEffect(() => {
    const fetchJobs = async () => {
      if (!jobIds.length) return;
      setLoading(true);
      const start = page * JOBS_PER_PAGE;
      const end = start + JOBS_PER_PAGE;
      const currentPageIds = jobIds.slice(start, end);

      const jobPromises = currentPageIds.map(async (id) => {
        const res = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`);
        return res.json();
      });

      const jobData = await Promise.all(jobPromises);
      setJobs((prev) => [...prev, ...jobData]);
      setLoading(false);
    };

    fetchJobs();
  }, [page, jobIds]);

  const loadMoreJobs = () => {
    setPage((prev) => prev + 1);
  };

  return (
    <div className="container">
      <h1 className="title">🧑‍💻 Hacker News Job Board</h1>
      {jobs.length === 0 && !loading && <p>No jobs found.</p>}

      <div className="job-list">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      {loading && <Loader />}

      {!loading && jobs.length < jobIds.length && (
        <button className="load-btn" onClick={loadMoreJobs}>
          Load More Jobs
        </button>
      )}
    </div>
  );
};

export default App;
