import React from "react";

const AuthVisualFrame = ({ formType = "login", image = null }) => {
  const isLogin = formType === "login";

  return (
    <div className="relative mx-auto w-full max-w-[460px] select-none py-6">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -inset-4 rounded-3xl opacity-35 blur-3xl" style={{background:"radial-gradient(circle at 30% 30%, #1FA2FF 0%, transparent 55%), radial-gradient(circle at 80% 75%, #FFD60A 0%, transparent 50%)",}}/>

      {/* Offset Diagonal-Grid Back Frame (Scholae Signature Frame) */}
      <div className="absolute top-10 left-4 -right-4 -bottom-0 rounded-2xl border border-[#2C333F]" style={{backgroundColor: "#0D131F", backgroundImage: "repeating-linear-gradient(135deg, rgba(175, 178, 191, 0.12) 0px, rgba(175, 178, 191, 0.12) 1px, transparent 1px, transparent 12px)"}} />

      {/* Main Foreground Card */}
      <div className="relative z-10 overflow-hidden rounded-2xl border border-[#2C333F] bg-[#161D29] shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
        {image ? (
          /* Optional: Pass your own login.webp / signup.webp image prop */
          <img src={image} alt={isLogin ? "Scholae Login" : "Scholae Signup"} loading="lazy" className="h-[380px] w-full object-cover" />
        ) : (
          /* Built-in Interactive-Style EdTech Workspace Illustration */
          <div className="flex flex-col p-6">
            {/* Mock Browser / IDE Top Bar */}
            <div className="mb-5 flex items-center justify-between border-b border-[#2C333F] pb-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#EF476F]" />
                <span className="h-3 w-3 rounded-full bg-[#FFD60A]" />
                <span className="h-3 w-3 rounded-full bg-[#06D6A0]" />
              </div>
              <span className="rounded-md bg-[#000814] px-3 py-1 font-mono text-[11px] text-[#838894]">
                {isLogin ? "Scholae.jsx" : "CareerPath.jsx"}
              </span>
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#06D6A0]" />
            </div>

            {/* Code Snippet Block */}
            <div className="rounded-xl border border-[#2C333F] bg-[#000814] p-4 font-mono text-xs leading-6 text-[#DBDDEA]">
              <p>
                <span className="text-[#C678DD]">const</span>{" "}
                <span className="text-[#47A5C5]">
                  {isLogin ? "learner" : "journey"}
                </span>{" "}
                <span className="text-[#FFD60A]">=</span> {"{"}
              </p>
              <p className="pl-4">
                <span className="text-[#999DAA]">platform:</span>{" "}
                <span className="text-[#06D6A0]">&quot;Scholae&quot;</span>,
              </p>
              <p className="pl-4">
                <span className="text-[#999DAA]">stack:</span> [
                <span className="text-[#FFD60A]">&quot;MERN&quot;</span>,{" "}
                <span className="text-[#FFD60A]">&quot;DSA&quot;</span>,{" "}
                <span className="text-[#FFD60A]">&quot;AI&quot;</span>],
              </p>
              <p className="pl-4">
                <span className="text-[#999DAA]">mode:</span>{" "}
                <span className="text-[#1FA2FF]">
                  {isLogin ? '"Resume Learning"' : '"Build Real Projects"'}
                </span>
                ,
              </p>
              <p>{"};"}</p>
            </div>

            {/* Progress / Course Preview Strip */}
            <div className="mt-5 rounded-xl border border-[#2C333F] bg-[#000814]/80 p-4">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-medium text-[#F1F2FF]">
                  {isLogin
                    ? "Full-Stack MERN Mastery"
                    : "Structured Roadmaps & Labs"}
                </span>
                <span className="font-semibold text-[#FFD60A]">
                  {isLogin ? "78%" : "100% Hands-On"}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#2C333F]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#1FA2FF] via-[#12D8FA] to-[#A6FFCB]"
                  style={{ width: isLogin ? "78%" : "92%" }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] text-[#838894]">
                <span>24/7 Doubt Support</span>
                <span>Verified Certificates</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating Badge — Top Right */}
      <div className="absolute top-1 -right-3 z-20 flex items-center gap-2.5 rounded-xl border border-[#2C333F] bg-[#161D29]/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFD60A]/15 text-[#FFD60A]">
          <svg
            className="h-4 w-4"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.173c.969 0 1.371 1.24.588 1.81l-3.376 2.454a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.376-2.454a1 1 0 00-1.175 0l-3.376 2.454c-.784.57-1.838-.196-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.173a1 1 0 00.95-.69l1.288-3.967z" />
          </svg>
        </div>
        <div>
          <p className="text-xs font-semibold text-[#F1F2FF]">4.9 / 5 Rating</p>
          <p className="text-[10px] text-[#838894]">12,000+ Reviews</p>
        </div>
      </div>

      {/* Floating Badge — Bottom Left */}
      <div className="absolute -bottom-2 -left-3 z-20 flex items-center gap-3 rounded-xl border border-[#2C333F] bg-[#161D29]/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md">
        <div className="flex -space-x-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#161D29] bg-[#1FA2FF] text-[10px] font-bold text-[#000814]">
            AK
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#161D29] bg-[#FFD60A] text-[10px] font-bold text-[#000814]">
            RS
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#161D29] bg-[#06D6A0] text-[10px] font-bold text-[#000814]">
            PM
          </span>
        </div>
        <div>
          <p className="text-xs font-semibold text-[#F1F2FF]">
            {isLogin ? "50K+ Active Learners" : "Join 50K+ Coders"}
          </p>
          <p className="flex items-center gap-1 text-[10px] text-[#06D6A0]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#06D6A0]" />
            Live classes today
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthVisualFrame;