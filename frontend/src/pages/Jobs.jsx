import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../utils/api";
import { getRole, getEmail } from "../utils/auth";

function Jobs() {
    const [jobs, setJobs] = useState([]);
    const [keyword, setKeyword] = useState("");
    const [query, setQuery] = useState("");
    const [message, setMessage] = useState("Loading jobs...");
    const [notice, setNotice] = useState("");
    const role = getRole();
    const email = getEmail();

    useEffect(() => {
        let ignore = false;

        api(`/jobs?keyword=${encodeURIComponent(query)}`)
            .then((data) => {
                if (ignore) return;
                setJobs(data);
                setMessage(data.length === 0 ? "No jobs found." : "");
            })
            .catch((error) => {
                if (!ignore) setMessage(error.message);
            });

        return () => { ignore = true; };
    }, [query]);

    const handleSearch = (e) => {
        e.preventDefault();
        setQuery(keyword);
    };

    const handleApply = async (id) => {
        setNotice("");
        try {
            await api(`/jobs/${id}/apply`, { method: "POST" });
            setNotice("Applied successfully! Track it under My Applications.");
        } catch (error) {
            setNotice(error.message);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this job and its applications?")) return;
        try {
            await api(`/jobs/${id}`, { method: "DELETE" });
            setJobs((prev) => prev.filter((j) => j.id !== id));
        } catch (error) {
            setNotice(error.message);
        }
    };

    return (
        <div>
            <h1>Available Jobs</h1>

            <form className="search" onSubmit={handleSearch}>
                <input
                    placeholder="Search by title, company or location"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                />
                <button type="submit">Search</button>
            </form>

            {notice && <p className="msg">{notice}</p>}
            {message && <p className="muted">{message}</p>}

            {jobs.map((job) => (
                <div className="card" key={job.id}>
                    <h2>{job.title}</h2>
                    <p>{job.company} &middot; {job.location}</p>
                    {job.salary && <p>Salary: {job.salary}</p>}
                    {job.description && <p className="muted">{job.description}</p>}

                    <div className="row">
                        {role === "JOB_SEEKER" && (
                            <button onClick={() => handleApply(job.id)}>Apply</button>
                        )}

                        {role === "RECRUITER" && job.postedBy === email && (
                            <>
                                <Link className="btn" to={`/jobs/${job.id}/applicants`}>Applicants</Link>
                                <Link className="btn secondary" to={`/edit-job/${job.id}`}>Edit</Link>
                                <button className="danger" onClick={() => handleDelete(job.id)}>Delete</button>
                            </>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default Jobs;
