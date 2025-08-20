import React, { useState } from "react";
import { registerUser, sendVerificationCode } from "../../api/auth";
import Input from "../../components/Input";
import Button from "../../components/Button";
import CodeInput from "../../components/CodeInput";
import { useNavigate } from "react-router-dom";

const Register: React.FC = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [code, setCode] = useState("");
    const [codeSent, setCodeSent] = useState(false);
    const navigate = useNavigate();

    const handleSendCode = async () => {
        try {
            await sendVerificationCode(email);
            setCodeSent(true);
        } catch (err) {
            console.error(err);
        }
    };

    const handleRegister = async () => {
        if (password !== confirmPassword) {
            alert("Passwords do not match");
            return;
        }
        try {
            await registerUser(email, password, code);
            alert("Account created successfully!");
            navigate("/auth/login"); // Redirect after register
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="max-w-md mx-auto mt-48 p-6 border rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4">Register</h2>
            <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            {!codeSent && <Button label="Send Code" onClick={handleSendCode} />}
            {codeSent && (
                <>
                    <Input
                        label="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <Input
                        label="Confirm Password"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                    <CodeInput value={code} onChange={setCode} />
                    <Button label="Register" onClick={handleRegister} />
                </>
            )}

            {/* Navigation Link */}
            <div className="mt-4 text-sm text-center">
                <button
                    onClick={() => navigate("/auth/login")}
                    className="text-blue-500 hover:underline"
                >
                    Already have an account?
                </button>
            </div>
        </div>
    );
};

export default Register;