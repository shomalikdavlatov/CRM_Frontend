import React, { useState } from "react";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { loginUser } from "../../api/auth";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            await loginUser(email, password);
            navigate('/');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="max-w-md mx-auto mt-48 p-6 border rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4">Login</h2>
            <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <Button label="Login" onClick={handleLogin} />

            {/* Navigation Links */}
            <div className="flex justify-between mt-4 text-sm">
                <button
                    onClick={() => navigate("/auth/register")}
                    className="text-blue-500 hover:underline"
                >
                    Do not have an account?
                </button>
                <button
                    onClick={() => navigate("/auth/forgot-password")}
                    className="text-blue-500 hover:underline"
                >
                    Forgot Password?
                </button>
            </div>
        </div>
    );
};

export default Login;