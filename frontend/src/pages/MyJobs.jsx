import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../utils/api";

function MyJobs() {
    const [jobs, setJobs] = useState([]);
    const [message, setMessage] = useState("Loading...");

    useEffect(() => {
        api("/jobs/mine")
            .then((data) => {
                setJobs(data);
                setMessage(data.length === 0 ? "You haven't posted any jobs yet." : "");
            })
            .catch((error) => setMessage(error.message));
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this job and its applications?")) return;
        try {
            await api(`/jobs/${id}`, { method: "DELETE" });
            setJobs((prev) => prev.filter((j) => j.id !== id));
        } catch (error) {
            setMessage(error.message);
        }
    };

    return (
        <div>
            <h1>My Jobs</h1>
            {message && <p className="muted">{message}</p>}

            {jobs.map((job) => (
                <div className="card" key={job.id}>
                    <h2>{job.title}</h2>
                    <p>{job.company} &middot; {job.location}</p>

                    <div className="row">
                        <Link className="btn" to={`/jobs/${job.id}/applicants`}>Applicants</Link>
                        <Link className="btn secondary" to={`/edit-job/${job.id}`}>Edit</Link>
                        <button className="danger" onClick={() => handleDelete(job.id)}>Delete</button>
                    </div>
                </div>
            ))}

            <Link className="btn" to="/add-job">+ Post New Job</Link>
        </div>
    );
}

export default MyJobs;
