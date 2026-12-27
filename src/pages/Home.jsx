import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import HighlightText from '../components/core/homepage/HighlightText';
import CTAButton from '../components/core/homepage/CTAButton';
import banner from '../assets/Images/banner.mp4';
import CodeBlocks from '../components/core/homepage/CodeBlocks';
import TimeLineSection from '../components/core/homepage/TimeLineSection';
import LearningSection from '../components/core/homepage/LearningSection';
import InstructorSection from '../components/core/homepage/InstructorSection';
import Footer from '../components/common/Footer';
import ExploreMore from '../components/core/homepage/ExploreMore';
import ReviewSlider from '../components/common/ReviewSlider';
import VideoSection from '../components/core/homepage/VideoSection';

const Home = () => {
    return (
        <div>
            {/* Section 1 */}
            <section className='relative mx-auto flex flex-col w-11/12 items-center justify-between gap-8 text-white'>
                {/* becom an instructor button */}
                <Link to={"/signup"}>
                    <div className='group mx-auto mt-16 w-fit rounded-full bg-richblack-800 p-1 font-bold text-richblack-200 drop-shadow-[0_1.5px_rgba(255,255,255,0.25)] transition-all duration-200 hover:scale-95 hover:drop-shadow-none border border-richblack-700'>
                        <div className="flex flex-row items-center gap-2 rounded-full px-4 md:px-6 lg:px-10 py-[5px] transition-all duration-200 group-hover:bg-richblack-900">
                            <p>Become an Instructor</p>
                            <ArrowRight size={20} className='text-yellow-50' />
                        </div>
                    </div>
                </Link>

                {/* Heading */}
                <div className="text-center text-4xl font-semibold">
                    <p>Accelerate Your Career with <HighlightText text={"Modern Tech Skills"} /> </p>
                </div>
                {/* Sub Heading */}
                <div className="-mt-3 w-[75%] text-center text-lg text-richblack-400">Master software engineering, AI, and cloud architecture at your own pace. Scholae combines structured video tracks, real-world projects, interactive browser coding labs, and 1-on-1 mentor feedback.</div>

                {/* button yellow and black */}
                <div className='flex gap-7 mt-8'>
                    <CTAButton text={"Explore Courses"} to={"/signup"} active={true} />
                    <CTAButton text={"Book a Free Demo"} to={"/login"} active={false} />
                </div>

                {/* video autoplay */}
                <div className='className="mx-3 my-10 shadow-[10px_-5px_50px_-5px] shadow-blue-200" w-11/12'>
                    {/* <video className="shadow-[20px_20px_rgba(255,255,255)]" autoPlay={true} muted={true} loop={true}>
                        <source src={banner} type='video/mp4' />
                    </video> */}
                    <VideoSection />
                </div>

                {/* code section 1 */}
                <div>
                    <CodeBlocks position={"lg:flex-row"} heading={<div className="text-4xl font-semibold">Build your <HighlightText text={"Engineering Edge"} /> with hands-on courses.</div>} subHeading={"Every Scholae curriculum is crafted by senior engineers from top product companies. Skip passive lectures—write production-grade code, debug real systems, and build a portfolio recruiters trust."} ctaButton1={{ text: "Try Interactive Lab", link: "/signup", active: true }} ctaButton2={{ text: "Learn More", to: "/signup", active: false }} codeColor={"text-yellow-25"} backgroundGradient={<div className="codeblock1 absolute"></div>} codeblock={`import { ScholaeLab } from "@scholae/core";\n export default function HeroApp() {\n\tconst track = "Full-Stack Engineering";\nreturn (\n<ScholaeLab\n\tmode = "interactive"\n\tmentorFeedback = {true}\ncourse = {track}\n/>\n);\n}`} />
                </div>

                {/* code section 2 */}
                <div>
                    <CodeBlocks position={"lg:flex-row-reverse"} heading={<div className="w-[100%] text-4xl font-semibold lg:w-[50%]"> Ship real projects <HighlightText text={"in minutes"} /></div>} subHeading={"No complex local setup required. Launch cloud workspaces right in your browser, test APIs, deploy full-stack applications, and get automated code reviews from lesson one."} ctaButton1={{ text: "Continue Learning", to: "/signup", active: true }} ctaButton2={{ text: "View Syllabus", to: "/signup", active: false }} codeColor={"text-white"} codeblock={`import React from "react";\n import CTAButton from "./Button";\nimport TypeAnimation from "react-type";\nimport { FaArrowRight } from "react-icons/fa";\n\nconst Home = () => {\nreturn (\n<div>Home</div>\n)\n}\nexport default Home;`} backgroundGradient={<div className="codeblock2 absolute"></div>} />
                </div>

                <ExploreMore />
            </section>


            {/* Section 2 */}
            <section className='bg-pure-greys-5 text-richblue-700'>
                <div className='homepage_bg h-[310px]'>
                    <div className='w-11/12 max-w-maxContent flex flex-col items-center gap-5 mx-auto'>
                        <div className='h-[150px]' />
                        <div className='flex flex-row gap-7 text-white'>
                            <CTAButton active={true} text={"Explore full catalog"} to={"/signup"} />
                            <CTAButton active={false} text={"Learn More"} to={"/login"} />
                        </div>
                    </div>
                </div>

                <div className="mx-auto flex w-11/12 max-w-maxContent flex-col items-center justify-between gap-8">
                    {/* Job that is in Demand - Section 1 */}
                    <div className="mb-10 mt-[50px] flex flex-col justify-between gap-7 lg:mt-20 lg:flex-row lg:gap-0">
                        <div className="text-4xl font-semibold lg:w-[45%] ">
                            <h2>Gain the expertise for a <HighlightText text={"high-growth tech career."} /> </h2>
                        </div>
                        {/* right section */}
                        <div className="flex flex-col items-start gap-10 lg:w-[40%]">
                            <p className='text-[16px]'>TThe modern engineering landscape demands more than syntax memorization. Scholae equips you with architectural thinking, real team workflows, and verified project experience to stand out in every technical interview.</p>
                            <CTAButton active={true} text={"Learn More"} to={"/signup"} />
                        </div>
                    </div>
                    <TimeLineSection />
                    <LearningSection />
                </div>
            </section>


            {/* Section 3 - Testimonials */}
            <section className="relative w-full overflow-hidden bg-richblack-900 py-20 text-white">
                <div className="mx-auto flex w-11/12 max-w-maxContent flex-col items-center gap-12">
                    <InstructorSection />
                    <div className="testimonial-section p-10 w-full"><ReviewSlider /></div>
                </div>
            </section>
            {/* Footer */}
            <Footer />
        </div>
    )
}

export default Home
