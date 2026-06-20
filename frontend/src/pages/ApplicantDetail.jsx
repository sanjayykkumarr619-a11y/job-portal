import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import API_URL from "../config";

function ApplicantDetail() {
  const { id } = useParams();
  const [application, setApplication] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplication = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_URL}/api/applications/${id}`);
        setApplication(res.data);
      } catch (err) {
        console.error(err);
        setError("Unable to load applicant details.");
      } finally {
        setLoading(false);
      }
    };

    fetchApplication();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white p-10">
        <div className="max-w-3xl mx-auto">
          <p className="text-center text-slate-400">Loading applicant details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black text-white p-10">
        <div className="max-w-3xl mx-auto">
          <p className="text-center text-red-400">{error}</p>
          <div className="mt-6 text-center">
            <Link
              to="/applicants"
              className="inline-flex rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Back to applicants
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-5xl font-bold">Applicant Details</h1>
            <p className="text-slate-400 mt-2">Review application information for this candidate.</p>
          </div>
          <Link
            to="/applicants"
            className="inline-flex rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Back to applicants
          </Link>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-950 p-8 shadow-[0_20px_120px_-70px_rgba(0,0,0,0.8)]">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-emerald-400">Job Title</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">{application.jobTitle}</h2>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-emerald-400">Company</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">{application.company}</h2>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-emerald-400">Applicant Email</p>
              <p className="mt-3 text-lg text-slate-100">{application.userEmail}</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-emerald-400">Applied</p>
              <p className="mt-3 text-lg text-slate-100">{new Date(application.createdAt).toLocaleString()}</p>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-emerald-400">Application ID</p>
              <p className="mt-3 text-lg text-slate-100 break-all">{application._id}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ApplicantDetail;
