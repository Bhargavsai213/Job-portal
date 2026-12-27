import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../utils/api";

function Signup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("JOB_SEEKER");
    const [company, setCompany] = useState("");
    const [companyLocation, setCompanyLocation] = useState("");
    const [phone, setPhone] = useState("");
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState(false);

    const handleSignup = async (e) => {
        e.preventDefault();
        setMessage("");

        const isRecruiter = role === "RECRUITER";

        try {
            await api("/auth/register", {
                method: "POST",
                body: JSON.stringify({
                    name,
                    email,
                    password,
                    role,
                    company: isRecruiter ? company : null,
                    companyLocation: isRecruiter ? companyLocation : null,
                    phone: isRecruiter ? phone : null,
                }),
            });

            setSuccess(true);
            setMessage("Registration successful! You can now log in.");
            setName(""); setEmail(""); setPassword("");
            setRole("JOB_SEEKER"); setCompany(""); setCompanyLocation(""); setPhone("");
        } catch (error) {
            setSuccess(false);
            setMessage(error.message);
        }
    };

    return (
        <form className="card" onSubmit={handleSignup}>
            <h1>Create Account</h1>

            <div className="field">
                <label>Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} required />
            </div>

            <div className="field">
                <label>Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>

            <div className="field">
                <label>Password</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>

            <div className="field">
                <label>I am a</label>
                <select value={role} onChange={(e) => setRole(e.target.value)}>
                    <option value="JOB_SEEKER">Job Seeker</option>
                    <option value="RECRUITER">Recruiter</option>
                </select>
            </div>

            {role === "RECRUITER" && (
                <>
                    <div className="field">
                        <label>Company Name</label>
                        <input value={company} onChange={(e) => setCompany(e.target.value)} required />
                    </div>

                    <div className="field">
                        <label>Company Location</label>
                        <input value={companyLocation} onChange={(e) => setCompanyLocation(e.target.value)} required />
                    </div>

                    <div className="field">
                        <label>Phone Number</label>
                        <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            pattern="[0-9]{10}"
                            title="Enter a 10-digit phone number"
                            required
                        />
                    </div>
                </>
            )}

            <button type="submit">Register</button>

            {message && <p className={success ? "ok" : "msg"}>{message}</p>}

            <p>Already have an account? <Link to="/login">Login</Link></p>
        </form>
    );
}

export default Signup;
