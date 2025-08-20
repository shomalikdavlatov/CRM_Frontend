import React from "react";
import {
    BrowserRouter as Router,
    Routes,
    Route,
} from "react-router-dom";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ProtectedRoute from "./components/ProtectedRoute"; // Import the ProtectedRoute component
import Index from "./pages/Index";

const App: React.FC = () => {
    return (
        <Router>
            <Routes>

                {/* Auth Routes */}
                <Route path="/auth/register" element={<Register />} />
                <Route path="/auth/login" element={<Login />} />
                <Route
                    path="/auth/forgot-password"
                    element={<ForgotPassword />}
                />

                {/* Protected Routes */}
                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <Index /> 
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </Router>
    );
};

export default App;
