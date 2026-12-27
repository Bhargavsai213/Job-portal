import { Navigate } from "react-router-dom";
import { isTokenValid } from "../utils/auth";

function ProtectedRoute({ children }) {
    if (!isTokenValid()) {
        localStorage.removeItem("token");
        return <Navigate to="/" replace />;
    }
    return children;
}

export default ProtectedRoute;
