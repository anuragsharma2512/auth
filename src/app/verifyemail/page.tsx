"use client";

import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function VerifyEmailPage() {

    const [token, setToken] = useState("");
    const [verified, setVerified] = useState(false);
    const [error, setError] = useState(false);

    const verifyUserEmail = async () => {
        try {
            await axios.post('/api/users/verifyemail', { token });
            setVerified(true);
        } catch (error: any) {
            setError(true);
            console.log(error.response.data);
        }
    };

    useEffect(() => {
        const urlToken = window.location.search.split("=")[1];
        setToken(urlToken || "");
    }, []);

    useEffect(() => {
        if (token.length > 0) {
            verifyUserEmail();
        }
    }, [token]);

    return (
        <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 px-4">
            
            <div className="w-full max-w-md bg-gray-800 shadow-2xl rounded-2xl p-8 text-center border border-gray-700">
                
                <h1 className="text-3xl font-bold text-white mb-4">
                    Email Verification
                </h1>

                
                <div className="bg-gray-900 text-gray-400 text-sm p-2 rounded-md mb-6 break-all">
                    {token ? token : "No token found"}
                </div>

                
                {!verified && !error && (
                    <div className="flex flex-col items-center gap-3">
                        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-gray-300">Verifying your email...</p>
                    </div>
                )}

                
                {verified && (
                    <div className="flex flex-col items-center gap-4">
                        <div className="text-green-400 text-4xl">✔</div>
                        <h2 className="text-green-400 font-semibold">
                            Email verified successfully
                        </h2>
                        <Link
                            href="/login"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition duration-200"
                        >
                            Go to Login
                        </Link>
                    </div>
                )}

                
                {error && (
                    <div className="flex flex-col items-center gap-4">
                        <div className="text-red-400 text-4xl">✖</div>
                        <h2 className="text-red-400 font-semibold">
                            Verification failed
                        </h2>
                        <p className="text-gray-400 text-sm">
                            The link may be expired or invalid.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}