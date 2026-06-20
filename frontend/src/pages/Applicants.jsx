import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import API_URL from "../config";

function Applicants() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchApplicants();
  }, []);

  const fetchApplicants = async () => {
    try {
      const res = await axios.get(
        `${API_URL}/api/applications`
      );

      setApplications(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white py-10">
      <div className="max-w-6xl mx-auto px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-5xl font-bold">Applicants</h1>
            <p className="mt-3 text-slate-400">View and inspect recruiter applications with a consistent UI.</p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-slate-800 bg-slate-950 shadow-[0_30px_90px_-60px_rgba(0,0,0,0.75)]">
          <table className="w-full min-w-[740px] border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900">
                <th className="text-left p-4 text-sm uppercase tracking-[0.18em] text-slate-500">Job Title</th>
                <th className="text-left p-4 text-sm uppercase tracking-[0.18em] text-slate-500">Company</th>
                <th className="text-left p-4 text-sm uppercase tracking-[0.18em] text-slate-500">Applicant Email</th>
                <th className="text-right p-4 text-sm uppercase tracking-[0.18em] text-slate-500">Action</th>
              </tr>
            </thead>

            <tbody>
              {applications.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-12 text-center text-slate-400">
                    No applicants yet.
                  </td>
                </tr>
              ) : (
                applications.map((app) => (
                  <tr
                    key={app._id}
                    className="border-b border-slate-800 hover:bg-slate-900 transition"
                  >
                    <td className="p-4 text-white">{app.jobTitle}</td>
                    <td className="p-4 text-slate-300">{app.company}</td>
                    <td className="p-4 text-slate-300">{app.userEmail}</td>
                    <td className="p-4 text-right">
                      <Link
                        to={`/applicants/${app._id}`}
                        className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-300 transition hover:bg-emerald-500/15"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Applicants;