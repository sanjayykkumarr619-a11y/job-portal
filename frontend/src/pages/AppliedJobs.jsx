import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../config";

function AppliedJobs() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `${API_URL}/api/applications`
        );
        setApplications(res.data);
        setError("");
      } catch (err) {
        console.log(err);
        setError("Failed to fetch applications");
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-8 py-20">
        <p className="text-center text-slate-400">Loading...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-8 py-20">
      <div className="mb-16">
        <h1 className="text-6xl font-bold mb-6">
          Applied Jobs
        </h1>

        <p className="text-slate-400 text-lg">
          View all your job applications.
        </p>

        {error && (
          <p className="mt-4 text-red-400 font-medium">{error}</p>
        )}
      </div>

      {applications.length === 0 ? (
        <p className="text-slate-400 text-center py-10">
          No applications yet.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left px-4 py-3 text-emerald-400 font-semibold">
                  Job Title
                </th>
                <th className="text-left px-4 py-3 text-emerald-400 font-semibold">
                  Company
                </th>
                <th className="text-left px-4 py-3 text-emerald-400 font-semibold">
                  Email
                </th>
                <th className="text-left px-4 py-3 text-emerald-400 font-semibold">
                  Applied At
                </th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr
                  key={app._id}
                  className="border-b border-slate-800 hover:bg-slate-900 transition"
                >
                  <td className="px-4 py-4 text-white">
                    {app.jobTitle}
                  </td>
                  <td className="px-4 py-4 text-slate-300">
                    {app.company}
                  </td>
                  <td className="px-4 py-4 text-slate-300">
                    {app.userEmail}
                  </td>
                  <td className="px-4 py-4 text-slate-400 text-sm">
                    {new Date(app.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AppliedJobs;