import { Play } from "lucide-react"

const VideoSection = () => {

    function toggleHeroPreview() {
        console.log("Toggle Hero Preview");
    }

    return (
        // Featured Hero Media Frame (Offset White Back-Shadow + Ambient Blue Glow)
        <div className="relative mt-14 sm:mt-16 w-full max-w-5xl">
            {/*  Ambient Blue Glow */}
            <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-[85%] h-40 rounded-full bg-[#12D8FA]/20 blur-[90px]"></div>

            {/* Signature Offset White Frame Shadow */}
            <div className="relative rounded-2xl bg-richblack-800 border border-richblack-700 shadow-[14px_14px_0px_0px_#F1F2FF] sm:shadow-[18px_18px_0px_0px_#F1F2FF] overflow-hidden text-left">
                {/* Workspace Top Bar */}
                <div className="bg-richblack-900/95 border-b border-richblack-700 px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-[#EF476F]"></span>
                        <span className="w-3 h-3 rounded-full bg-yellow-50"></span>
                        <span className="w-3 h-3 rounded-full bg-[#06D6A0]"></span>
                        <span className="ml-3 text-xs font-mono text-richblack-300 hidden sm:inline">scholae.app/classroom/full-stack-mern</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#06D6A0]/15 text-[#06D6A0] text-[11px] font-semibold">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#06D6A0] animate-pulse"></span>
                            Interactive Lab Active
                        </span>
                    </div>
                </div>

                {/* Interactive Classroom & Video Player Preview */}
                <div className="grid grid-cols-1 lg:grid-cols-12 bg-richblack-900">
                    {/* Left 7 cols: Video Lesson & Play Preview Toggle */}
                    <div className="lg:col-span-7 p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-richblack-700 flex flex-col justify-between">
                        <div className="relative rounded-xl bg-richblack-800 border border-richblack-700 overflow-hidden aspect-video flex flex-col items-center justify-center p-6">
                            {/* Animated Background SVG inside Video Stage */}
                            <svg viewBox="0 0 420 220" className="absolute inset-0 w-full h-full opacity-40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="20" y="20" width="180" height="12" rx="6" fill="#2C333F" />
                                <rect x="20" y="46" width="120" height="10" rx="5" fill="#1FA2FF" fillOpacity = "0.5" />
                                <rect x="20" y="70" width="240" height="10" rx="5" fill="#2C333F" />
                                <rect x="20" y="94" width="200" height="10" rx="5" fill="#FFD60A" fillOpacity = "0.4" />
                                <circle cx="340" cy="110" r="52" stroke="#12D8FA" strokeOpacity = "0.35" strokeWidth = "2" strokeDasharray ="6 6" />
                                <circle cx="340" cy="110" r="32" fill="#161D29" stroke="#FFD60A" strokeOpacity = "0.5" strokeWidth = "1.5" />
                            </svg>

                            {/* Interactive Play Preview Overlay */}
                            <div className="relative z-10 text-center">
                                <button id="heroPlayBtn" type="button" onClick = {toggleHeroPreview} className="w-16 h-16 rounded-full bg-yellow-50 text-richblack-900 flex items-center justify-center shadow-[0_0_30px_rgba(255,214,10,0.45)] hover:scale-105 transition-transform mx-auto cursor-pointer" aria-label="Play Course Preview">
                                    <Play size={20} className="w-7 h-7 fill-richblack-900 ml-0.5" />
                                </button>
                                <p id="heroPreviewLabel" className="mt-3 text-sm font-semibold text-richblack-5">
                                    Watch Lesson Preview: Building Scalable REST APIs
                                </p>
                                <p id="heroPreviewSub" className="text-xs text-richblack-300 mt-0.5">
                                    Module 04 • 18:45 mins • HD 1080p
                                </p>
                            </div>

                            {/* Progress Scrubber */}
                            <div className="absolute bottom-3 left-4 right-4 z-10">
                                <div className="w-full h-1.5 bg-richblack-900 rounded-full overflow-hidden">
                                    <div id="heroProgressBar" className="h-full w-1/3 bg-gradient-to-r from-[#1FA2FF] to-yellow-50 rounded-full transition-all duration-500"></div>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Lesson Metadata */}
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-richblack-300">
                            <div className="flex items-center gap-2">
                                <span className="w-6 h-6 rounded-full bg-yellow-50/20 text-yellow-50 font-bold text-[10px] flex items-center justify-center">DR</span>
                                <span className="text-richblack-100 font-medium">Dr. R. Kumar • Senior Software Engineer @ Scholae</span>
                            </div>
                            <span className="text-[#06D6A0] font-medium">★ 4.9 (2,480 learners)</span>
                        </div>
                    </div>

                    {/* Right 5 cols: Live Lab Console & Curriculum Checklist */}
                    <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-4">
                        <div>
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-richblack-300 mb-3">
                                Live Sandbox Terminal
                            </p>
                            <div className="rounded-xl bg-richblack-800 border border-richblack-700 p-3.5 font-mono text-xs space-y-1.5 text-richblack-100">
                                <p><span className="text-[#06D6A0]">$</span> npx scholae-cli init api-server</p>
                                <p className="text-richblack-300">✓ Express + MongoDB template ready</p>
                                <p className="text-richblack-300">✓ JWT middleware configured</p>
                                <p className="text-yellow-50">→ All 12 unit tests passing (142ms)</p>
                            </div>
                        </div>

                        <div className="space-y-2.5">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-richblack-300">
                                Course Progress
                            </p>
                            <div className="p-3 rounded-lg bg-richblack-800 border border-richblack-700 flex items-center justify-between text-xs">
                                <span className="flex items-center gap-2 text-richblack-5 font-medium">
                                    <i data-lucide="check-circle-2" className="w-4 h-4 text-[#06D6A0]"></i>
                                    1. React Hooks &amp; State
                                </span>
                                <span className="text-[#06D6A0]">Done</span>
                            </div>
                            <div className="p-3 rounded-lg bg-richblack-800 border border-yellow-50/40 flex items-center justify-between text-xs">
                                <span className="flex items-center gap-2 text-richblack-5 font-medium">
                                    <i data-lucide="play-circle" className="w-4 h-4 text-yellow-50"></i>
                                    2. Auth &amp; Database Design
                                </span>
                                <span className="text-yellow-50 font-semibold">In Progress</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default VideoSection