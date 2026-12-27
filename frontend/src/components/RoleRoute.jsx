import { Navigate } from "react-router-dom";
import { isTokenValid, getRole } from "../utils/auth";

function RoleRoute({ role, children }) {
    if (!isTokenValid()) {
        localStorage.removeItem("token");
        return <Navigate to="/" replace />;
    }
    if (getRole() !== role) {
        return <Navigate to="/jobs" replace />;
    }
    return children;
}

export default RoleRoute;
