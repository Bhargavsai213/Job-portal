import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../utils/api";

// Used for both "Post Job" (/add-job) and "Edit Job" (/edit-job/:id)
function AddJob() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [company, setCompany] = useState("");
    const [location, setLocation] = useState("");
    const [salary, setSalary] = useState("");
    const [description, setDescription] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (!id) return;

        api(`/jobs/${id}`)
            .then((job) => {
                setTitle(job.title || "");
                setCompany(job.company || "");
                setLocation(job.location || "");
                setSalary(job.salary || "");
                setDescription(job.description || "");
            })
            .catch((error) => setMessage(error.message));
    }, [id]);

    async function handleSubmit(e) {
        e.preventDefault();
        setMessage("");

        try {
            await api(id ? `/jobs/${id}` : "/jobs", {
                method: id ? "PUT" : "POST",
                body: JSON.stringify({ title, company, location, salary, description }),
            });
            navigate("/my-jobs");
        } catch (error) {
            setMessage(error.message);
        }
    }

    return (
        <form className="card" onSubmit={handleSubmit}>
            <h1>{id ? "Edit Job" : "Post a Job"}</h1>

            <div className="field">
                <label>Job Title</label>
                <input value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>

            <div className="field">
                <label>Company</label>
                <input value={company} onChange={(e) => setCompany(e.target.value)} required />
            </div>

            <div className="field">
                <label>Location</label>
                <input value={location} onChange={(e) => setLocation(e.target.value)} required />
            </div>

            <div className="field">
                <label>Salary (optional)</label>
                <input value={salary} onChange={(e) => setSalary(e.target.value)} placeholder="e.g. 6 LPA" />
            </div>

            <div className="field">
                <label>Description (optional)</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>

            <button type="submit">{id ? "Save Changes" : "Post Job"}</button>

            {message && <p className="msg">{message}</p>}
        </form>
    );
}

export default AddJob;
