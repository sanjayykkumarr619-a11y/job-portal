import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import API_URL from "../config";

function Home() {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user?.role === "recruiter") {
    return <Navigate to="/dashboard" />;
  }

  const [jobs, setJobs] = useState([]);
  const [message, setMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/jobs`);
        setJobs(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchJobs();
  }, []);

  const applyJob = async (job) => {
    try {
      const response = await axios.post(`${API_URL}/api/applications`, {
        userEmail: user?.email || "",
        jobId: job._id,
        jobTitle: job.title,
        company: job.company,
      });

      console.log(response.data);
      setMessage("Applied Successfully!");
    } catch (error) {
      console.log(error);
      if (error.response?.data?.message) {
        setMessage(error.response.data.message);
      } else {
        setMessage("Application Failed");
      }
    }
  };

  const getCompanyInitials = (company) => {
    if (!company) return "JP";
    return company
      .split(" ")
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  const buildJobTags = (job) => {
    const baseTags = job.title
      .split(" ")
      .slice(0, 3)
      .map((word) => word.replace(/[^A-Za-z0-9]/g, ""))
      .filter(Boolean);

    const fallback = ["Remote", "Growth", "Team", "Product"];
    return Array.from(new Set([...baseTags, ...fallback])).slice(0, 4);
  };

  const filteredJobs = jobs.filter((job) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      job.title.toLowerCase().includes(searchLower) ||
      job.company.toLowerCase().includes(searchLower) ||
      job.description.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div className="min-h-screen bg-[#040d1d] text-slate-100">
      <section className="relative overflow-hidden border-b border-white/10 pb-12">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[-12%] top-0 h-[420px] w-[420px] rounded-full bg-emerald-500/10 blur-[140px]" />
          <div className="absolute right-0 top-[20%] h-[320px] w-[320px] rounded-full bg-slate-800/70 blur-[110px]" />
          <div className="absolute right-[-10%] bottom-0 h-[240px] w-[240px] rounded-full bg-emerald-400/5 blur-[90px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 md:px-12 pt-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              {filteredJobs.length}+ roles matching
            </div>

            <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl">
              Find work
              <span className="block bg-gradient-to-r from-emerald-400 via-emerald-300 to-white bg-clip-text text-transparent">
                you'll actually love
              </span>
            </h1>

            <p className="mt-3 max-w-xl text-base leading-7 text-slate-400">
              Discover top opportunities, connect with leading companies, and land your next career move with a premium experience designed for modern talent.
            </p>

            <div className="mt-6 flex items-center gap-3 rounded-full border border-emerald-400/30 bg-white/5 px-5 py-3 backdrop-blur-xl focus-within:border-emerald-400/60 focus-within:bg-white/10 transition duration-300">
              <svg className="h-5 w-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search by job title, company, or skill..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 bg-transparent text-white placeholder-slate-500 outline-none text-sm"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <a
                href="#available-jobs"
                className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-7 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_18px_70px_-35px_rgba(16,185,129,0.85)] transition duration-300 hover:bg-emerald-400 hover:shadow-[0_22px_80px_-40px_rgba(16,185,129,0.95)]"
              >
                Browse Jobs
              </a>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="mt-8 grid gap-3 sm:grid-cols-3"
            >
              {[
                { label: "Open Jobs", value: `${jobs.length}+` },
                { label: "Companies", value: "500+" },
                { label: "Candidates", value: "2K+" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl transition duration-300 hover:border-emerald-400/30"
                >
                  <p className="text-2xl font-semibold text-emerald-400">{stat.value}</p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.22em] text-slate-400">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            {message && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 max-w-md rounded-2xl border border-emerald-400/15 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
              >
                {message}
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      <section id="available-jobs" className="relative mx-auto max-w-7xl px-6 md:px-12 py-12">
        <div className="mb-6 max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-white">Available Jobs</h2>
          <p className="mt-1.5 max-w-xl text-sm leading-6 text-slate-400">
            Explore carefully selected roles from fast-moving teams.
          </p>
        </div>

        <div className="grid items-start gap-5 md:grid-cols-2">
          {filteredJobs.map((job, index) => (
            <motion.div
              key={job._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: "easeOut" }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-[24px] border border-white/10 bg-white/5 p-6 shadow-[0_30px_100px_-70px_rgba(0,0,0,0.85)] backdrop-blur-xl transition-all duration-300 hover:border-emerald-400/30"
            >
              <div className="absolute inset-x-6 top-0 h-1 rounded-full bg-gradient-to-r from-emerald-400/70 via-transparent to-emerald-400/0 opacity-0 transition duration-300 group-hover:opacity-100" />

              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-950/75 text-xl font-bold text-emerald-400 ring-1 ring-emerald-400/20">
                    {getCompanyInitials(job.company)}
                  </div>
                  <div>
                    <p className="text-lg font-bold leading-tight text-white">{job.title}</p>
                    <p className="mt-0.5 text-sm font-medium text-emerald-400">{job.company}</p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap justify-end gap-1.5">
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-slate-300">
                    Full Time
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-slate-300">
                    Remote
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-slate-300">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                  📍 {job.location}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 font-semibold text-emerald-300">
                  💰 {job.salary}
                </span>
              </div>

              <p className="mt-4 text-sm leading-6 text-slate-400">{job.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {buildJobTags(job).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5">
                <motion.button
                  type="button"
                  onClick={() => applyJob(job)}
                  whileTap={{ scale: 0.97 }}
                  className="w-full rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950 transition duration-300 hover:bg-emerald-400 hover:shadow-[0_20px_70px_-30px_rgba(16,185,129,1)]"
                >
                  Apply Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="mt-10 rounded-[24px] border border-white/10 bg-white/5 px-8 py-14 text-center text-slate-500 shadow-[0_30px_90px_-70px_rgba(0,0,0,0.9)]">
            {searchTerm 
              ? `No jobs found for "${searchTerm}" — try a different search.` 
              : "No jobs available right now — check back soon."}
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;