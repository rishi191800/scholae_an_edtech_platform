import HighLightText from '../components/core/homepage/HighlightText';
import BannerImage1 from '../assets/Images/aboutus1.webp';
import BannerImage2 from '../assets/Images/aboutus2.webp';
import BannerImage3 from '../assets/Images/aboutus3.webp';
import Quote from '../components/core/about/Quote';
import FoundingStory from '../assets/Images/FoundingStory.png';
import StatsComponent from '../components/core/about/StatsComponent';
import LearningGrid from '../components/core/about/LearningGrid';
import Footer from '../components/common/Footer';
import ReviewSlider from '../components/common/ReviewSlider';
import CardTop from '../components/core/about/CardTop';

const About = () => {
    return (
        <div>
            {/* section 1 */}
            <section className="bg-richblack-800">
                {/* set max width  */}
                <div className="relative mx-auto flex w-11/12 max-w-maxContent flex-col justify-between gap-10 text-center text-white">
                    {/* heading */}
                    <h1 className="mx-auto py-20 text-4xl font-semibold lg:w-[70%]">Driving Innovation in Online Education for a <HighLightText text={"Brighter Future"} />
                        <p className="mx-auto mt-3 text-center text-base font-medium text-richblack-300 lg:w-[95%]">Scholae is at the forefront of transforming modern tech education. We empower learners globally with interactive browser labs, structured career roadmaps, and real-time guidance from senior industry mentors.</p>
                    </h1>
                    <div className="sm:h-[70px] lg:h-[100px]"></div>
                    <div className="hidden lg:block absolute left-1/2 top-full z-20 w-full -translate-x-1/2 -translate-y-1/2">
                        <CardTop />
                    </div>
                </div>
                <div className="lg:hidden p-10 ">
                    <CardTop />
                </div>
            </section>


            {/* Section 2 */}
            <section className="mt-15 border-b border-richblack-700">
                <div className="mx-auto flex w-11/12 max-w-maxContent flex-col justify-between gap-10 text-richblack-500">
                    <div className="h-[100px] "></div>
                    <Quote />
                </div>
            </section>

            {/* section 3 */}
            <section className="mx-auto flex w-11/12 max-w-maxContent flex-col justify-between gap-10 text-richblack-500">
                {/* first row */}
                <div className="flex flex-col items-center gap-10 lg:flex-row justify-between">
                    <div className="my-24 flex lg:w-[50%] flex-col gap-10">
                        <h1 className="bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#FCB045] bg-clip-text text-4xl font-semibold text-transparent lg:w-[70%] ">Our Founding Story</h1>
                        <p className="text-base font-medium text-richblack-300 lg:w-[95%]">Scholae was born out of a simple observation: traditional computer science classrooms and passive video tutorials leave a massive gap between academic theory and real-world software engineering. Our founders—engineers and educators who hired and mentored hundreds of developers—set out to build a platform where learners write production code from day one.</p>

                        <p className="text-base font-medium text-richblack-300 lg:w-[95%]">What started as a small cohort of curious builders has grown into a thriving global learning ecosystem. Today, Scholae empowers students, career switchers, and working engineers to master full-stack development, AI, and cloud architecture without geographical or financial barriers.</p>
                    </div>


                    <div className="relative mx-auto w-full max-w-lg lg:mx-0">

                        {/* Soft Rose/Pink Radial Backlight */}
                        <div className="pointer-events-none absolute -inset-5 rounded-3xl opacity-35 blur-3xl"
                            style={{ background: "radial-gradient(circle at 50% 50%, #FD1D1D 0%, #833AB4 45%, transparent 75%)" }}></div>

                        <div className="relative rounded-2xl border border-richblack-700 bg-richblack-800 p-6 shadow-2xl">

                            <div className="mb-4 flex items-center justify-between border-b border-richblack-700 pb-4">
                                <div className="flex items-center gap-2">
                                    <span className="h-2.5 w-2.5 rounded-full bg-pink-200"></span>
                                    <span className="text-xs font-semibold text-richblack-5">
                                        Scholae Engineering Studio
                                    </span>
                                </div>

                                <span className="font-mono text-[11px] text-richblack-300">
                                    Est. 2026
                                </span>
                            </div>

                            {/* Custom Journey & Studio SVG */}
                            <svg viewBox="0 0 420 200" className="h-auto w-full" fill="none" xmlns="http://www.w3.org/2000/svg"
                                aria-label="Scholae founding journey illustration" role="img">
                                <rect width="420" height="200" rx="12" fill="#000814" />

                                {/* Curved Milestone Path */}
                                <path d="M40 150 C110 150, 120 70, 210 70 C300 70, 310 120, 380 48" stroke="#FD1D1D" strokeOpacity="0.6" strokeWidth="3" strokeDasharray="6 6" />

                                {/* Milestone 1 */}
                                <circle cx="40" cy="150" r="8" fill="#161D29" stroke="#833AB4" strokeWidth="3" />

                                <text x="40" y="176" textAnchor="middle" fill="#AFB2BF" fontSize="10">
                                    First Cohort
                                </text>

                                {/* Milestone 2 */}
                                <circle cx="210" cy="70" r="9" fill="#161D29" stroke="#FD1D1D" strokeWidth="3" />

                                <text x="210" y="48" textAnchor="middle" fill="#F1F2FF" fontSize="10.5" fontWeight="600">
                                    Interactive Labs
                                </text>

                                {/* Milestone 3 */}
                                <circle cx="380" cy="48" r="10" fill="#FFD60A" />

                                <text x="360" y="28" textAnchor="middle" fill="#FFD60A" fontSize="10.5" fontWeight="700">
                                    12K+ Learners
                                </text>

                                {/* Bottom Studio Metric Pills */}
                                <rect x="24" y="102" width="118" height="32" rx="8" fill="#161D29" stroke="#2C333F" />

                                <text x="83" y="122" textAnchor="middle" fill="#A6FFCB" fontSize="10" fontFamily="monospace">
                                    94% Completion
                                </text>

                                <rect x="266" y="138" width="130" height="36" rx="8" fill="#161D29" stroke="#2C333F" />

                                <text x="331" y="160" textAnchor="middle" fill="#F1F2FF" fontSize="10" fontFamily="monospace">Global Community</text>
                            </svg>
                        </div>
                    </div>

                </div>

                {/* second row */}
                <div className="flex flex-col items-center lg:gap-10 lg:flex-row justify-between">
                    <div className="my-24 flex lg:w-[40%] flex-col gap-10">
                        <h1 className="bg-gradient-to-b from-[#FF512F] to-[#F09819] bg-clip-text text-4xl font-semibold text-transparent lg:w-[70%]">Our Vision</h1>

                        <p className="text-base font-medium text-richblack-300 lg:w-[95%]">With this vision in mind, we set out to redefine online technical education. Our team of dedicated engineers and curriculum designers works tirelessly to craft an intuitive, high-impact platform that blends cutting-edge cloud labs with engaging project storytelling—making world-class mentorship accessible to every ambitious learner.</p>
                    </div>

                    <div className="my-24 flex lg:w-[40%] flex-col gap-10">
                        <h1 className="bg-gradient-to-b from-[#1FA2FF] via-[#12D8FA] to-[#A6FFCB] text-transparent bg-clip-text text-4xl font-semibold lg:w-[70%]">Our Mission</h1>

                        <p className="text-base font-medium text-richblack-300 lg:w-[95%]">Our mission goes far beyond delivering online courses. We aim to cultivate a vibrant community of lifelong builders where learners collaborate, review each other's code, and grow together. Through live Q&A sessions, peer hackathons, and continuous mentor support, Scholae turns curiosity into lasting engineering careers.</p>
                    </div>
                </div>
            </section>

            {/* section 4 */}
            <StatsComponent />

            {/* section 5 */}
            <section className="mx-auto mt-20 flex w-11/s12 max-w-maxContent flex-col justify-between gap-10 text-white">
                <LearningGrid />
            </section>

            <div className="relative mx-auto my-20 flex w-11/12 max-w-maxContent flex-col items-center justify-between gap-8 bg-richblack-900 text-white">
                {/* Reviews from Other Learner */}
                <ReviewSlider />
            </div>
            <Footer />
        </div>
    )
}

export default About
