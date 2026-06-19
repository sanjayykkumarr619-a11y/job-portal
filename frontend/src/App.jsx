import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/jobs");

      console.log("API Response:", res.data);

      setJobs(res.data);
    } catch (error) {
      console.log("ERROR:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">
      <h1 className="text-4xl font-bold mb-10">Jobs Count: {jobs.length}</h1>

      {jobs.map((job) => (
        <div
          key={job._id}
          className="border border-white p-5 mb-5 rounded"
        >
          <h2>{job.title}</h2>
          <p>{job.company}</p>
          <p>{job.location}</p>
          <p>{job.salary}</p>
        </div>
      ))}
    </div>
  );
}

export default App;