import { useState } from "react";
import axios from "axios";
import API_URL from "../config";

function Dashboard() {
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    description: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleCreateJob = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!form.title.trim() || !form.company.trim() || !form.location.trim() || !form.salary.trim() || !form.description.trim()) {
      setError("Please fill out all required job fields.");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${API_URL}/api/jobs`,
        form
      );

      console.log(res.data);

      setSuccess("Job created successfully!");
      setForm({
        title: "",
        company: "",
        location: "",
        salary: "",
        description: "",
      });
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to create job"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">
          Recruiter Dashboard
        </h1>

        <p className="text-slate-400 mb-8">
          Create and manage job postings.
        </p>

        <form
          onSubmit={handleCreateJob}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4"
        >
          <input
            type="text"
            name="title"
            placeholder="Job Title"
            value={form.title}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-slate-800"
          />

          <input
            type="text"
            name="company"
            placeholder="Company Name"
            value={form.company}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-slate-800"
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={form.location}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-slate-800"
          />

          <input
            type="text"
            name="salary"
            placeholder="Salary"
            value={form.salary}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-slate-800"
          />

          <textarea
            name="description"
            placeholder="Job Description"
            value={form.description}
            onChange={handleChange}
            rows="5"
            className="w-full p-3 rounded-lg bg-slate-800"
          />

          <button
            type="submit"
            className="w-full bg-emerald-500 py-3 rounded-lg font-semibold"
          >
            {loading ? "Creating..." : "Create Job"}
          </button>

          {error && (
            <p className="text-center text-red-400">{error}</p>
          )}
          {success && (
            <p className="text-center text-emerald-400">{success}</p>
          )}
        </form>

      </div>
    </div>
  );
}

export default Dashboard;