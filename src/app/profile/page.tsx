"use client"
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ProfilePage(){
    const router = useRouter()
    const [data,setData] = useState("nothing");

    const logout=async()=>{
        try {
            await axios.get('/api/users/logout')
            router.push('/login')
        } catch (error) {
            console.log(error)
        }
    }

    const getUserDetails = async ()=>{
        try {
            const res = await axios.get('/api/users/me');
            console.log(res.data);
            setData(res.data.data._id);
        } catch (error:any) {
            console.log(error)
        }
    }

    return(
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500 p-4">
            
            {/* Card */}
            <div className="bg-white/10 backdrop-blur-lg shadow-2xl rounded-3xl p-8 w-full max-w-md text-center border border-white/20">
                
                <h1 className="text-3xl font-bold text-white mb-2">👤 Profile</h1>
                <p className="text-gray-200 mb-6">Welcome to your dashboard</p>

                {/* User ID Section */}
                <div className="bg-white/20 rounded-xl p-4 mb-6">
                    <p className="text-sm text-gray-200">User ID</p>
                    <h2 className="text-lg font-semibold text-white break-all mt-1">
                        {data==="nothing" 
                            ? "Not Loaded" 
                            : <Link 
                                href={`/profile/${data}`} 
                                className="underline hover:text-yellow-300 transition">
                                    {data}
                              </Link>}
                    </h2>
                </div>

                {/* Buttons */}
                <div className="flex flex-col gap-4">
                    
                    <button
                        onClick={getUserDetails}
                        className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-xl transition duration-200 shadow-md hover:scale-105"
                    >
                        🔍 Get User ID
                    </button>

                    <button
                        onClick={logout}
                        className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-xl transition duration-200 shadow-md hover:scale-105"
                    >
                        🚪 Logout
                    </button>
                </div>
            </div>
        </div>
    )
}