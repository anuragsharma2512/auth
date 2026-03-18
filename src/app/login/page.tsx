"use client";
import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation";
import { axios } from "axios";

export default function LoginPage() {

    const [user, setUser] = React.useState({
        email: "",
        password: "",
    })

    const onLogin = async () => {

    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 px-4">

            <div className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">

                <h1 className="text-3xl font-bold text-center text-white mb-6">
                    Welcome Back
                </h1>

                <div className="mb-4">
                    <label className="block text-sm text-gray-300 mb-1">
                        Email
                    </label>
                    <input
                        className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
                        type="email"
                        id="email"
                        value={user.email}
                        onChange={(e) => setUser({ ...user, email: e.target.value })}
                        placeholder="Enter your email"
                    />
                </div>

                <div className="mb-6">
                    <label className="block text-sm text-gray-300 mb-1">
                        Password
                    </label>
                    <input
                        className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
                        type="email"
                        id="email"
                        value={user.password}
                        onChange={(e) => setUser({ ...user, password: e.target.value })}
                        placeholder="Enter your password"
                    />
                </div>

                <button
                    onClick={onLogin}
                    className="w-full p-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition duration-200 shadow-lg"
                >
                    Login
                </button>

                <div className="flex items-center my-6">
                    <div className="flex-1 h-px bg-gray-600"></div>
                    <span className="px-3 text-gray-400 text-sm">OR</span>
                    <div className="flex-1 h-px bg-gray-600"></div>
                </div>

                <p className="text-center text-gray-400 text-sm">
                    Don't have an account?{" "}
                    <Link href="/signup" className="text-blue-400 hover:underline">
                        Signup
                    </Link>
                </p>

            </div>
        </div>
    )
}