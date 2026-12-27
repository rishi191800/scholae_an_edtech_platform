
const CardTop = () => {
    return (
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">

            {/* Card 1: Interactive Code Labs */}
            <div className="group rounded-2xl border border-richblack-700 bg-richblack-900 p-4 shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:border-[#12D8FA]/50 sm:p-5">

                <div className="overflow-hidden rounded-xl border border-richblack-700/80 bg-richblack-800 p-3 sm:p-4">

                    <div className="mb-3 flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                            <span className="h-2.5 w-2.5 rounded-full bg-pink-200"></span>
                            <span className="h-2.5 w-2.5 rounded-full bg-yellow-50"></span>
                            <span className="h-2.5 w-2.5 rounded-full bg-caribbeangreen-200"></span>
                        </div>

                        <span className="font-mono text-[10px] text-[#12D8FA]">
                            sandbox.jsx
                        </span>
                    </div>

                    <svg viewBox="0 0 260 120" className="h-auto w-full" fill="none">
                        <rect width="260" height="120" rx="8" fill="#000814" />

                        <text x="14" y="26" fill="#1FA2FF" fontSize="10" fontFamily="monospace">const</text>
                        <text x="50" y="26" fill="#FFD60A" fontSize="10" fontFamily="monospace">lab</text>
                        <text x="72" y="26" fill="#F1F2FF" fontSize="10" fontFamily="monospace">= createLab();</text>

                        <text x="14" y="48" fill="#A6FFCB" fontSize="10" fontFamily="monospace">
                            lab.runTests();
                        </text>

                        <rect x="14" y="66" width="232" height="40" rx="6" fill="#161D29" stroke="#2C333F" />

                        <text x="24" y="84" fill="#06D6A0" fontSize="9.5" fontFamily="monospace">
                            ✓ 18/18 specs passed
                        </text>

                        <text x="24" y="98" fill="#838894" fontSize="9" fontFamily="monospace">
                            Build time: 112ms
                        </text>
                    </svg>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                    <div className="text-left">
                        <h3 className="text-sm font-bold text-richblack-5">
                            Interactive Code Labs
                        </h3>

                        <p className="mt-1 text-xs text-richblack-300">
                            Zero-setup cloud IDE in your browser
                        </p>
                    </div>

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#12D8FA]/10 text-[#12D8FA]">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <polyline points="16 18 22 12 16 6" />
                            <polyline points="8 6 2 12 8 18" />
                        </svg>
                    </div>
                </div>
            </div>


            {/* Card 2: Live Mentor Collaboration */}
            <div className="group rounded-2xl border border-richblack-700 bg-richblack-900 p-4 shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:border-yellow-50/50 sm:p-5">

                <div className="overflow-hidden rounded-xl border border-richblack-700/80 bg-richblack-800 p-3 sm:p-4">

                    <div className="mb-3 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-caribbeangreen-200">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-caribbeangreen-200"></span>
                            Live 1:1 Session
                        </span>

                        <span className="font-mono text-[10px] text-richblack-300">
                            HD Audio
                        </span>
                    </div>

                    <svg viewBox="0 0 260 120" className="h-auto w-full" fill="none">
                        <rect width="260" height="120" rx="8" fill="#000814" />

                        <rect x="12" y="14" width="112" height="92" rx="8" fill="#161D29" stroke="#FFD60A" strokeOpacity="0.5" />

                        <circle cx="68" cy="48" r="16" fill="#FFD60A" fillOpacity="0.2" stroke="#FFD60A" />

                        <text x="68" y="52" textAnchor="middle" fill="#FFD60A" fontSize="11" fontWeight="700">
                            MN
                        </text>

                        <text x="68" y="84" textAnchor="middle" fill="#F1F2FF" fontSize="9.5" fontWeight="600">
                            Staff Mentor
                        </text>

                        <rect x="136" y="14" width="112" height="92" rx="8" fill="#161D29" stroke="#2C333F" />

                        <circle cx="192" cy="48" r="16" fill="#12D8FA" fillOpacity="0.2" stroke="#12D8FA" />

                        <text x="192" y="52" textAnchor="middle" fill="#12D8FA" fontSize="11" fontWeight="700">
                            YOU
                        </text>

                        <text x="192" y="84" textAnchor="middle" fill="#AFB2BF" fontSize="9.5">
                            Screen Sharing
                        </text>
                    </svg>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                    <div className="text-left">
                        <h3 className="text-sm font-bold text-richblack-5">
                            Live Mentor Collaboration
                        </h3>

                        <p className="mt-1 text-xs text-richblack-300">
                            Real-time debugging &amp; code reviews
                        </p>
                    </div>

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-yellow-50/10 text-yellow-50">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                    </div>
                </div>
            </div>


            {/* Card 3: Project-Based Mastery */}
            <div className="group rounded-2xl border border-richblack-700 bg-richblack-900 p-4 shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:border-caribbeangreen-200/50 sm:col-span-2 sm:mx-auto sm:w-[70%] lg:col-span-1 lg:mx-0 lg:w-full sm:p-5">

                <div className="overflow-hidden rounded-xl border border-richblack-700/80 bg-richblack-800 p-3 sm:p-4">

                    <div className="mb-3 flex items-center justify-between">
                        <span className="text-[10px] font-semibold text-yellow-50">
                            Production Deploy
                        </span>

                        <span className="font-mono text-[10px] text-caribbeangreen-200">
                            v2.4 Live
                        </span>
                    </div>

                    <svg viewBox="0 0 260 120" className="h-auto w-full" fill="none">
                        <rect width="260" height="120" rx="8" fill="#000814" />

                        <rect x="14" y="16" width="232" height="24" rx="6" fill="#161D29" stroke="#2C333F" />
                        <circle cx="28" cy="28" r="5" fill="#06D6A0" />

                        <text x="40" y="31" fill="#F1F2FF" fontSize="9.5" fontWeight="600">
                            API Gateway &amp; Auth
                        </text>

                        <rect x="14" y="48" width="232" height="24" rx="6" fill="#161D29" stroke="#2C333F" />
                        <circle cx="28" cy="60" r="5" fill="#06D6A0" />

                        <text x="40" y="63" fill="#F1F2FF" fontSize="9.5" fontWeight="600">
                            React Dashboard UI
                        </text>

                        <rect x="14" y="80" width="232" height="24" rx="6" fill="#161D29" stroke="#FFD60A" strokeOpacity="0.6" />
                        <circle cx="28" cy="92" r="5" fill="#FFD60A" />

                        <text x="40" y="95" fill="#FFD60A" fontSize="9.5" fontWeight="600">
                            Portfolio Certificate Issued
                        </text>
                    </svg>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                    <div className="text-left">
                        <h3 className="text-sm font-bold text-richblack-5">
                            Project-Based Mastery
                        </h3>

                        <p className="mt-1 text-xs text-richblack-300">
                            Ship deployed full-stack applications
                        </p>
                    </div>

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-caribbeangreen-200/10 text-caribbeangreen-200">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="m12 19 7-7 3 3-7 7-3-3z" />
                            <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18" />
                            <path d="m2 2 7.586 7.586" />
                            <circle cx="11" cy="11" r="2" />
                        </svg>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default CardTop;
