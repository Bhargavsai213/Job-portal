import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../utils/api";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
            const token = await api("/auth/login", {
                method: "POST",
                body: JSON.stringify({ email, password }),
            });
            localStorage.setItem("token", token);
            navigate("/jobs");
        } catch (error) {
            setMessage(error.message);
        }
    };

    return (
        <form className="card" onSubmit={handleLogin}>
            <h1>Login</h1>

            <div className="field">
                <label>Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>

            <div className="field">
                <label>Password</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>

            <button type="submit">Login</button>

            {message && <p className="msg">{message}</p>}

            <p>New user? <Link to="/signup">Signup</Link></p>
        </form>
    );
}

export default Login;
