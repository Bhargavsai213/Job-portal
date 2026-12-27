import { useState, useEffect } from "react";
import { api } from "../utils/api";

function MyApplications() {
    const [applications, setApplications] = useState([]);
    const [message, setMessage] = useState("Loading...");

    useEffect(() => {
        api("/applications/mine")
            .then((data) => {
                setApplications(data);
                setMessage(data.length === 0 ? "You haven't applied to any jobs yet." : "");
            })
            .catch((error) => setMessage(error.message));
    }, []);

    return (
        <div>
            <h1>My Applications</h1>
            {message && <p className="muted">{message}</p>}

            {applications.map((a) => (
                <div className="card" key={a.id}>
                    <h2>{a.jobTitle}</h2>
                    <p>{a.company} &middot; {a.location}</p>
                    <p>
                        Status: <span className={`badge ${a.status}`}>{a.status}</span>
                    </p>
                    <p className="muted">Applied on {new Date(a.appliedAt).toLocaleDateString()}</p>
                </div>
            ))}
        </div>
    );
}

export default MyApplications;
