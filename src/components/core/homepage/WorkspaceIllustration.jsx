
const WorkspaceIllustration = () => {
    return (
        <div class="mt-14 flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-0 w-full">
             {/* Card 1: Track Your Progress (Blue Header) */}
            <div class="w-full max-w-[320px] bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden lg:-mr-8 lg:-rotate-6 hover:rotate-0 hover:z-30 hover:scale-105 transition-all duration-300 text-left relative z-10">
                <div class="bg-[#1FA2FF]/15 px-5 py-3 border-b border-[#1FA2FF]/20 flex items-center justify-between">
                    <span class="text-xs font-bold text-[#0369A1]">Track Your Progress</span>
                    <i data-lucide="trending-up" class="w-4 h-4 text-[#0369A1]"></i>
                </div>
                <div class="p-5 space-y-4">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-2xl font-extrabold text-richblack-900">92%</p>
                            <p class="text-xs text-slate-500">Weekly Goal Met</p>
                        </div>
                        <div class="w-12 h-12 rounded-full border-4 border-[#1FA2FF] flex items-center justify-center text-xs font-bold text-richblack-900">
                            14d
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
                        <div class="p-2.5 rounded-lg bg-slate-50">
                            <p class="text-sm font-bold text-richblack-900">2,450 XP</p>
                            <p class="text-[11px] text-slate-500">Earned this week</p>
                        </div>
                        <div class="p-2.5 rounded-lg bg-slate-50">
                            <p class="text-sm font-bold text-emerald-600">Top 5%</p>
                            <p class="text-[11px] text-slate-500">Cohort rank</p>
                        </div>
                    </div>
                </div>
            </div>

             {/* Card 2: Peer Collaboration (Rose/Pink Header) */}
            <div class="w-full max-w-[330px] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden lg:rotate-2 hover:rotate-0 hover:z-30 hover:scale-105 transition-all duration-300 text-left relative z-20">
                <div class="bg-rose-100 px-5 py-3 border-b border-rose-200 flex items-center justify-between">
                    <span class="text-xs font-bold text-rose-700">Peer Collaboration</span>
                    <i data-lucide="users" class="w-4 h-4 text-rose-600"></i>
                </div>
                <div class="p-5 space-y-3">
                    <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50">
                        <div class="flex items-center gap-2.5">
                            <span class="w-8 h-8 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">AN</span>
                            <div>
                                <p class="text-xs font-bold text-richblack-900">Ananya Verma</p>
                                <p class="text-[11px] text-slate-500">Reviewed PR #42</p>
                            </div>
                        </div>
                        <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">Approved</span>
                    </div>
                    <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50">
                        <div class="flex items-center gap-2.5">
                            <span class="w-8 h-8 rounded-full bg-amber-500 text-white text-xs font-bold flex items-center justify-center">RK</span>
                            <div>
                                <p class="text-xs font-bold text-richblack-900">Rohan Kulkarni</p>
                                <p class="text-[11px] text-slate-500">Mentor • Live Q&amp;A</p>
                            </div>
                        </div>
                        <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">Online</span>
                    </div>
                    <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50">
                        <div class="flex items-center gap-2.5">
                            <span class="w-8 h-8 rounded-full bg-rose-500 text-white text-xs font-bold flex items-center justify-center">SP</span>
                            <div>
                                <p class="text-xs font-bold text-richblack-900">Sneha Patel</p>
                                <p class="text-[11px] text-slate-500">Study Group Lead</p>
                            </div>
                        </div>
                        <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">Active</span>
                    </div>
                </div>
            </div>

             {/* Card 3: Smart Study Planner (Yellow Header) */}
            <div class="w-full max-w-[320px] bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden lg:-ml-8 lg:rotate-6 hover:rotate-0 hover:z-30 hover:scale-105 transition-all duration-300 text-left relative z-10">
                <div class="bg-yellow-50/40 px-5 py-3 border-b border-yellow-50/50 flex items-center justify-between">
                    <span class="text-xs font-bold text-amber-900">Smart Study Planner</span>
                    <i data-lucide="calendar" class="w-4 h-4 text-amber-800"></i>
                </div>
                <div class="p-5">
                    <div class="flex items-center justify-between mb-3">
                        <span class="text-xs font-bold text-richblack-900">December 2026</span>
                        <span class="text-[10px] font-semibold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">4 Sessions</span>
                    </div>
                    <div class="grid grid-cols-7 gap-1 text-center text-[11px]">
                        <span class="text-slate-400 font-semibold">M</span>
                        <span class="text-slate-400 font-semibold">T</span>
                        <span class="text-slate-400 font-semibold">W</span>
                        <span class="text-slate-400 font-semibold">T</span>
                        <span class="text-slate-400 font-semibold">F</span>
                        <span class="text-slate-400 font-semibold">S</span>
                        <span class="text-slate-400 font-semibold">S</span>
                        <span class="py-1 rounded text-slate-600">14</span>
                        <span class="py-1 rounded bg-yellow-50 font-bold text-richblack-900">15</span>
                        <span class="py-1 rounded text-slate-600">16</span>
                        <span class="py-1 rounded bg-blue-100 font-bold text-blue-700">17</span>
                        <span class="py-1 rounded text-slate-600">18</span>
                        <span class="py-1 rounded bg-emerald-100 font-bold text-emerald-700">19</span>
                        <span class="py-1 rounded text-slate-600">20</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default WorkspaceIllustration