import React, { useState } from 'react';
import { useAuth } from "../hook/useAuth";
import { useNavigate } from "react-router";
import ContinueWithGoogle from '../Components/ContinuewithGoogle';



const Login = () => {
const { handleLogin } = useAuth();
const navigate = useNavigate();


const [formData, setFormData] = useState({
    email: '',
    password: ''
});

const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
};

const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Login submitted:", formData);

    try {
        const user = await handleLogin({
            email: formData.email,
            password: formData.password
        });

        console.log("LOGIN SUCCESS:", user);

        if (user.role === "buyer") {
            navigate("/");
        } else if (user.role === "seller") {
            navigate("/seller/dashboard");
        }

    } catch (error) {
        console.error("Login failed:", error.response?.data || error.message);
    }
};

return (
    <>
        {/* Fonts */}
        <link
            href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond&family=Inter&display=swap"
            rel="stylesheet"
        />

        <div className="min-h-screen flex items-center justify-center px-6"
            style={{ backgroundColor: '#fbf9f6', fontFamily: "'Inter', sans-serif" }}
        >
            <div className="w-full max-w-md bg-white shadow-lg p-8 rounded-xl">

                {/* Header */}
                <h1 className="text-3xl mb-8 text-center"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Login
                </h1>

                {/* Form */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">

                    {/* Email */}
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email"
                        required
                        className="border-b p-2 outline-none"
                    />

                    {/* Password */}
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Password"
                        required
                        className="border-b p-2 outline-none"
                    />
                     

                                {/* <a
            href="http://localhost:3000/api/auth/google"
            className="inline-block mt-2 text-sm font-medium underline text-[black] hover:text-[#FFD700] transition-colors duration-200"
            >
            Continue with Google
            </a> */}
                    <ContinueWithGoogle />
                    {/* Button */}
                    <button
                        type="submit"
                        className="py-3 mt-4 text-white rounded"
                        style={{ backgroundColor: '#1b1c1a' }}
                    >
                        Sign In
                    </button>
                </form>

                {/* Footer */}
                <p className="text-center mt-6 text-sm">
                    Don't have an account?{" "}
                    <a href="/register" className="underline">
                        Sign up
                    </a>
                </p>

            </div>
        </div>
    </>
);


};

export default Login;
