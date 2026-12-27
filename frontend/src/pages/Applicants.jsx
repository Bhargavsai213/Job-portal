import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../utils/api";

function Applicants() {
    const { id } = useParams();
    const [applications, setApplications] = useState([]);
    const [message, setMessage] = useState("Loading...");

    useEffect(() => {
        api(`/jobs/${id}/applications`)
            .then((data) => {
                setApplications(data);
                setMessage(data.length === 0 ? "No applicants yet." : "");
            })
            .catch((error) => setMessage(error.message));
    }, [id]);

    const updateStatus = async (appId, status) => {
        try {
            const updated = await api(`/applications/${appId}/status`, {
                method: "PUT",
                body: JSON.stringify({ status }),
            });
            setApplications((prev) => prev.map((a) => (a.id === appId ? updated : a)));
        } catch (error) {
            setMessage(error.message);
        }
    };

    return (
        <div>
            <h1>Applicants</h1>
            <p><Link to="/my-jobs">&larr; Back to My Jobs</Link></p>
            {message && <p className="muted">{message}</p>}

            {applications.map((a) => (
                <div className="card" key={a.id}>
                    <h2>{a.applicantName}</h2>
                    <p>{a.applicantEmail}</p>
                    <p>Applied for: {a.jobTitle}</p>
                    <p>Status: <span className={`badge ${a.status}`}>{a.status}</span></p>

                    <div className="row">
                        <button disabled={a.status === "SHORTLISTED"} onClick={() => updateStatus(a.id, "SHORTLISTED")}>
                            Shortlist
                        </button>
                        <button className="danger" disabled={a.status === "REJECTED"} onClick={() => updateStatus(a.id, "REJECTED")}>
                            Reject
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default Applicants;
