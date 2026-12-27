import { Award, BookOpenCheck, Briefcase, Code2, GitPullRequest } from 'lucide-react';
import CTAButton from '../homepage/CTAButton';
import HighlightText from '../homepage/HighlightText';

const LearningGrid = () => {
    return (
        <section className ="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className ="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                 {/* Intro Cell: Spans 2 Columns on Desktop (Transparent Background) */}
                <div className ="md:col-span-2 lg:col-span-2 pb-10 lg:pr-10 flex flex-col justify-between">
                    <div>
                        <h2 className ="text-3xl sm:text-4xl font-bold text-richblack-5 leading-tight tracking-tight">
                            World-Class Learning for
                            <HighlightText text={" Anyone, Anywhere"} />
                        </h2>
                        <p className ="mt-4 text-sm sm:text-base text-richblack-100 leading-relaxed max-w-lg">
                            Scholae partners with leading tech practitioners and engineering teams to bring flexible, affordable, and job-relevant learning tracks to individuals and organizations worldwide.
                        </p>
                    </div>
                    <CTAButton active={true} text={"Explore Courses"} />
                </div>

                {/* Card 1 (#2C333F) */}
                <div className ="bg-richblack-700 p-7 min-h-[260px] flex flex-col justify-between border border-richblack-700 hover:border-yellow-50/40 transition-colors">
                    <div className ="w-10 h-10 rounded-lg bg-richblack-800 text-yellow-50 flex items-center justify-center mb-5">
                        <BookOpenCheck className ="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className ="text-lg font-bold text-richblack-5">Industry-Aligned Curriculum</h3>
                        <p className ="mt-3 text-sm text-richblack-100 leading-relaxed">
                            Save months of guesswork. Every Scholae syllabus is continuously updated to reflect modern production stacks and hiring benchmarks.
                        </p>
                    </div>
                </div>

                {/* Card 2 (#161D29) */}
                <div className ="bg-richblack-800 p-7 min-h-[260px] flex flex-col justify-between border border-richblack-800 hover:border-[#12D8FA]/40 transition-colors">
                    <div className ="w-10 h-10 rounded-lg bg-richblack-900 text-[#12D8FA] flex items-center justify-center mb-5">
                        <Code2 className ="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className ="text-lg font-bold text-richblack-5">Interactive Learning Labs</h3>
                        <p className ="mt-3 text-sm text-richblack-100 leading-relaxed">
                            Practice directly inside cloud sandboxes with real databases, live previews, and instant test suites—no local setup required.
                        </p>
                    </div>
                </div>

                {/* Card 3 (#2C333F) — Row 2 starts at Column 2 on Desktop */}
                <div className ="lg:col-start-2 bg-richblack-700 p-7 min-h-[260px] flex flex-col justify-between border border-richblack-700 hover:border-caribbeangreen-200/40 transition-colors">
                    <div className ="w-10 h-10 rounded-lg bg-richblack-800 text-caribbeangreen-200 flex items-center justify-center mb-5">
                        <Award className ="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className ="text-lg font-bold text-richblack-5">Verified Certification</h3>
                        <p className ="mt-3 text-sm text-richblack-100 leading-relaxed">
                            Earn tamper-proof, employer-verifiable Scholae certificates upon completing capstone projects and technical assessments.
                        </p>
                    </div>
                </div>

                {/* Card 4 (#161D29) */}
                <div className ="bg-richblack-800 p-7 min-h-[260px] flex flex-col justify-between border border-richblack-800 hover:border-yellow-50/40 transition-colors">
                    <div className ="w-10 h-10 rounded-lg bg-richblack-900 text-yellow-50 flex items-center justify-center mb-5">
                        <GitPullRequest className ="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className ="text-lg font-bold text-richblack-5">Automated Code Reviews</h3>
                        <p className ="mt-3 text-sm text-richblack-100 leading-relaxed">
                            Receive instant automated static analysis alongside personalized architectural feedback from senior engineers on every submission.
                        </p>
                    </div>
                </div>

                {/* Card 5 (#2C333F) */}
                <div className ="bg-richblack-700 p-7 min-h-[260px] flex flex-col justify-between border border-richblack-700 hover:border-[#12D8FA]/40 transition-colors">
                    <div className ="w-10 h-10 rounded-lg bg-richblack-800 text-[#12D8FA] flex items-center justify-center mb-5">
                        <Briefcase className ="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className ="text-lg font-bold text-richblack-5">Career-Ready Outcomes</h3>
                        <p className ="mt-3 text-sm text-richblack-100 leading-relaxed">
                            From mock system design interviews to portfolio polish, Scholae prepares you to step confidently into high-impact engineering roles.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default LearningGrid
