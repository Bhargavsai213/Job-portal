import { Navigate } from "react-router-dom";
import { isTokenValid } from "../utils/auth";

function PublicRoute({ children }) {
    if (isTokenValid()) {
        return <Navigate to="/jobs" replace />;
    }
    localStorage.removeItem("token");
    return children;
}

export default PublicRoute;
