import { Link, useNavigate } from "react-router-dom";
import { isTokenValid, getRole, logout } from "../utils/auth";

function Navbar() {
    const navigate = useNavigate();
    const loggedIn = isTokenValid();
    const role = getRole();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <nav className="navbar">
            <Link to={loggedIn ? "/jobs" : "/"} className="brand">Job Portal</Link>

            {loggedIn ? (
                <>
                    <Link to="/jobs">Jobs</Link>

                    {role === "RECRUITER" && (
                        <>
                            <Link to="/add-job">Post Job</Link>
                            <Link to="/my-jobs">My Jobs</Link>
                        </>
                    )}

                    {role === "JOB_SEEKER" && (
                        <Link to="/my-applications">My Applications</Link>
                    )}

                    <button onClick={handleLogout}>Logout</button>
                </>
            ) : (
                <>
                    <Link to="/">Login</Link>
                    <Link to="/signup">Signup</Link>
                </>
            )}
        </nav>
    );
}

export default Navbar;
