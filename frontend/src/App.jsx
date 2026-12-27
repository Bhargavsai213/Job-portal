import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Jobs from "./pages/Jobs";
import AddJob from "./pages/AddJob";
import MyJobs from "./pages/MyJobs";
import Applicants from "./pages/Applicants";
import MyApplications from "./pages/MyApplications";

import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import RoleRoute from "./components/RoleRoute";
import Navbar from "./components/Navbar";

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <div className="container">
                <Routes>
                    <Route path="/" element={<PublicRoute><Login /></PublicRoute>} />
                    <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
                    <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />

                    <Route path="/jobs" element={<ProtectedRoute><Jobs /></ProtectedRoute>} />

                    {/* Recruiter */}
                    <Route path="/add-job" element={<RoleRoute role="RECRUITER"><AddJob /></RoleRoute>} />
                    <Route path="/edit-job/:id" element={<RoleRoute role="RECRUITER"><AddJob /></RoleRoute>} />
                    <Route path="/my-jobs" element={<RoleRoute role="RECRUITER"><MyJobs /></RoleRoute>} />
                    <Route path="/jobs/:id/applicants" element={<RoleRoute role="RECRUITER"><Applicants /></RoleRoute>} />

                    {/* Job seeker */}
                    <Route path="/my-applications" element={<RoleRoute role="JOB_SEEKER"><MyApplications /></RoleRoute>} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;
