
import { RefreshCw, ShieldCheck, BookOpen, Clock, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import {
    getMaintenanceStatus,
    getUserDetails
} from "../services/operations/profileAPI";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import logo from '../assets/Logo/Scholae_logo.png'

const MaintenanceMode = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        if (localStorage.getItem("token")) {
            const token = JSON.parse(localStorage.getItem("token"));
            dispatch(getUserDetails(token, navigate));
        }

        getMaintenanceStatus(dispatch);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleRefresh = async () => {
        setRefreshing(true);

        try {
            await getMaintenanceStatus(dispatch);
        } finally {
            setTimeout(() => setRefreshing(false), 700);
        }
    };

    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-richblack-900 flex items-center justify-center px-4 py-12">

            {/* Background decorations */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -left-40 w-96 h-96 bg-yellow-50/5 rounded-full blur-[100px]" />
                <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-richblack-700/30 rounded-full" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] border border-richblack-700/30 rounded-full" />
            </div>

            {/* Main Card */}
            <main className="relative z-10 w-full max-w-5xl">

                <div className="relative overflow-hidden rounded-3xl border border-richblack-700 bg-richblack-800/90 shadow-[0_25px_100px_rgba(0,0,0,0.45)] backdrop-blur-xl">

                    {/* Top gradient line */}
                    <div className="h-1 w-full bg-gradient-to-r from-blue-400 via-yellow-50 to-caribbeangreen-200" />

                    <div className="px-6 py-12 sm:px-12 sm:py-14 lg:px-20">

                        {/* Brand */}
                        <div className="flex items-center justify-center gap-2 mb-10">
                            <div className="w-50">
                                <img src={logo} alt="" />
                            </div>
                        </div>

                        {/* Status badge */}
                        <div className="flex justify-center mb-5">
                            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-200/20 bg-yellow-200/5">
                                <span className="relative flex h-2.5 w-2.5">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-200 opacity-75" />
                                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-yellow-200" />
                                </span>
                                <span className="text-xs font-semibold tracking-widest uppercase text-yellow-200">
                                    Scheduled Maintenance
                                </span>
                            </div>
                        </div>

                        {/* Illustration */}
                        <div className="flex justify-center mb-8">
                            <div className="relative">

                                <div className="absolute inset-0 bg-yellow-50/10 blur-[65px] rounded-full" />

                                <svg
                                    viewBox="0 0 280 150"
                                    className="relative w-64 sm:w-80 h-auto float-slow"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    role="img"
                                    aria-label="Servers being maintained"
                                >
                                    <ellipse cx="140" cy="132" rx="92" ry="10" fill="#000814" fillOpacity="0.7" />

                                    <rect x="78" y="24" width="124" height="100" rx="12" fill="#000814" stroke="#2C333F" strokeWidth="2" />

                                    <rect x="90" y="36" width="100" height="22" rx="6" fill="#161D29" stroke="#2C333F" strokeWidth="1.5" />
                                    <circle cx="102" cy="47" r="3" fill="#06D6A0" className="led-1" />
                                    <circle cx="112" cy="47" r="3" fill="#12D8FA" className="led-2" />
                                    <rect x="128" y="44" width="50" height="6" rx="3" fill="#2C333F" />

                                    <rect x="90" y="64" width="100" height="22" rx="6" fill="#161D29" stroke="#2C333F" strokeWidth="1.5" />
                                    <circle cx="102" cy="75" r="3" fill="#FFD60A" className="led-2" />
                                    <circle cx="112" cy="75" r="3" fill="#FFD60A" className="led-3" />
                                    <rect x="128" y="72" width="38" height="6" rx="3" fill="#2C333F" />

                                    <rect x="90" y="92" width="100" height="22" rx="6" fill="#161D29" stroke="#2C333F" strokeWidth="1.5" />
                                    <circle cx="102" cy="103" r="3" fill="#12D8FA" className="led-3" />
                                    <rect x="128" y="100" width="44" height="6" rx="3" fill="#2C333F" />

                                    <g className="gear-cw" transform="translate(206, 42)">
                                        <circle cx="0" cy="0" r="14" stroke="#FFD60A" strokeWidth="3.5" strokeDasharray="6 4" fill="#161D29" />
                                        <circle cx="0" cy="0" r="5" fill="#FFD60A" />
                                    </g>

                                    <g className="gear-ccw" transform="translate(68, 96)">
                                        <circle cx="0" cy="0" r="16" stroke="#12D8FA" strokeWidth="3.5" strokeDasharray="7 4" fill="#161D29" />
                                        <circle cx="0" cy="0" r="6" fill="#12D8FA" />
                                    </g>

                                    <rect x="34" y="34" width="34" height="24" rx="6" fill="#161D29" stroke="#2C333F" strokeWidth="1.5" />
                                    <text x="51" y="50" textAnchor="middle" fill="#A6FFCB" fontFamily="monospace" fontSize="11" fontWeight="700">&lt;/&gt;</text>
                                </svg>

                                <div className="absolute -top-2 right-2 sm:right-0 bg-richblack-700 border border-richblack-600 p-2.5 rounded-xl shadow-xl animate-bounce">
                                    <Sparkles size={19} className="text-yellow-50" />
                                </div>
                            </div>
                        </div>

                        {/* Heading */}
                        <div className="text-center max-w-2xl mx-auto space-y-4">

                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-richblack-5 leading-tight">
                                We're Making Things
                                <span className="block mt-2 bg-gradient-to-r from-yellow-50 via-yellow-200 to-caribbeangreen-200 bg-clip-text text-transparent">
                                    Better for You!
                                </span>
                            </h1>

                            <p className="text-richblack-300 text-sm sm:text-base lg:text-lg leading-relaxed">
                                Scholae is currently undergoing scheduled maintenance
                                to improve your learning experience, enhance video
                                streaming, and boost overall platform performance.
                                We'll be back soon with something better!
                            </p>
                        </div>

                        {/* Information cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">

                            <div className="flex items-start gap-4 p-5 rounded-2xl bg-richblack-700/50 border border-richblack-600">
                                <div className="p-3 rounded-xl bg-caribbeangreen-200/10">
                                    <ShieldCheck size={23} className="text-caribbeangreen-200" />
                                </div>

                                <div>
                                    <h3 className="text-sm font-semibold text-richblack-5 mb-1">
                                        Your Data is Safe
                                    </h3>
                                    <p className="text-xs text-richblack-300 leading-relaxed">
                                        Your enrolled courses, certificates, and learning progress are completely safe.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-5 rounded-2xl bg-richblack-700/50 border border-richblack-600">
                                <div className="p-3 rounded-xl bg-yellow-200/10">
                                    <Clock size={23} className="text-yellow-200" />
                                </div>

                                <div>
                                    <h3 className="text-sm font-semibold text-richblack-5 mb-1">
                                        Back Soon
                                    </h3>
                                    <p className="text-xs text-richblack-300 leading-relaxed">
                                        Our team is working hard to restore everything as quickly as possible.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Retry section */}
                        <div className="flex flex-col items-center mt-10 gap-4">

                            <button
                                type="button"
                                onClick={handleRefresh}
                                disabled={refreshing}
                                className="group flex items-center justify-center gap-3 rounded-xl bg-yellow-50 px-7 py-3.5 text-sm font-bold text-richblack-900 shadow-lg shadow-yellow-50/10 transition-all duration-300 hover:bg-yellow-100 hover:scale-[1.03] active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                <RefreshCw
                                    size={17}
                                    className={refreshing ? "animate-spin" : "group-hover:rotate-180 transition-transform duration-500"}
                                />
                                {refreshing ? "Checking Status..." : "Check Again"}
                            </button>

                            <p className="text-xs text-richblack-400 text-center">
                                Thank you for your patience and understanding.
                            </p>
                        </div>

                    </div>

                    {/* Bottom decorative section */}
                    <div className="border-t border-richblack-700 px-6 py-5 bg-richblack-900/40">
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 max-w-2xl mx-auto">
                            <p className="text-xs text-richblack-400">
                                © {new Date().getFullYear()} Scholae. All rights reserved.
                            </p>

                            <div className="flex items-center gap-2 text-xs text-richblack-400">
                                <span className="w-2 h-2 rounded-full bg-yellow-200 animate-pulse" />
                                Improving your learning experience
                            </div>
                        </div>
                    </div>

                </div>

            </main>
        </div>
    );
};

export default MaintenanceMode;
