import React, { useEffect, useState, type JSX } from "react";
import { Navigate } from "react-router-dom";
import { toast } from "react-toastify"; // Import toast

const ProtectedRoute: React.FC<{ children: JSX.Element }> = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(true); // Add loading state

    useEffect(() => {
        // Check if 'auth_token' exists in the cookies
        const authToken = false;


        if (authToken) {
            setIsAuthenticated(true);
        } else {
            setIsAuthenticated(false);
            // Show notification if the user is not authenticated
            toast.error("You need to log in to access this page.", {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: true,
            });
        }

        setLoading(false); // Set loading to false after checking authentication
    }, []);

    // If loading, show nothing to avoid redirecting prematurely
    if (loading) {
        return <div>Loading...</div>;
    }

    // If not authenticated, redirect to the login page
    if (!isAuthenticated) {
        return <Navigate to="/auth/login" replace />;
    }

    // If authenticated, render the protected content
    return children;
};

export default ProtectedRoute;
