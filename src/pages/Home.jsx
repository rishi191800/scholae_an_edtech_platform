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

const Home = () => {
    return (
        <div>
            {/* Section 1 */}
            <section className='relative mx-auto flex flex-col w-11/12 items-center justify-between gap-8 text-white'>
                {/* becom an instructor button */}
                <Link to={"/signup"}>
                    <div className='group mx-auto mt-16 w-fit rounded-full bg-richblack-800 p-1 font-bold text-richblack-200 drop-shadow-[0_1.5px_rgba(255,255,255,0.25)] transition-all duration-200 hover:scale-95 hover:drop-shadow-none"'>
                        <div className="flex flex-row items-center gap-2 rounded-full px-4 md:px-6 lg:px-10 py-[5px] transition-all duration-200 group-hover:bg-richblack-900">
                            <p>Become an Instructor</p>
                            <ArrowRight />
                        </div>
                    </div>
                </Link>

                {/* Heading */}
                <div className="text-center text-4xl font-semibold">
                    <p>Empower Your Future with <HighlightText text={"Coding Skills "} /> </p>
                </div>
                {/* Sub Heading */}
                <div className="-mt-3 w-[75%] text-center text-lg font-bold text-richblack-300">
                    With our online coding courses, you can learn at your own pace, from
                    anywhere in the world, and get access to a wealth of resources,
                    including hands-on projects, quizzes, and personalized feedback from
                    instructors.
                </div>

                {/* button yellow and black */}
                <div className='flex gap-7 mt-8'>
                    <CTAButton text={"Learn More"} to={"/signup"} active={true} />
                    <CTAButton text={"Book a Demo"} to={"/login"} active={false} />
                </div>

                {/* video autoplay */}
                <div className='className="mx-3 my-10 shadow-[10px_-5px_50px_-5px] shadow-blue-200" w-11/12'>
                    <video className="shadow-[20px_20px_rgba(255,255,255)]" autoPlay={true} muted={true} loop={true}>
                        <source src={banner} type='video/mp4' />
                    </video>
                </div>

                {/* code section 1 */}
                <div>
                    <CodeBlocks position={"lg:flex-row"} heading={<div className="text-4xl font-semibold">Unlock your <HighlightText text={"coding potential"} /> with our online courses.</div>} subHeading={"Our courses are designed and taught by industry experts who have years of experience in coding and are passionate about sharing their knowledge with you."} ctaButton1={{ text: "Try it Yourself", link: "/signup", active: true }} ctaButton2={{ text: "Learn More", to: "/signup", active: false }} codeColor={"text-yellow-25"} backgroundGradient={<div className="codeblock1 absolute"></div>} codeblock={`<!DOCTYPE html>\n <html lang="en">\n<head>\n<title>This is myPage</title>\n</head>\n<body>\n<h1><a href="/">Header</a></h1>\n<nav> <a href="/one">One</a> <a href="/two">Two</a> <a href="/three">Three</a>\n</nav>\n</body>`} />
                </div>

                {/* code section 2 */}
                <div>
                    <CodeBlocks position={"lg:flex-row-reverse"}
                        heading={<div className="w-[100%] text-4xl font-semibold lg:w-[50%]"> Start <HighlightText text={"coding in seconds"} /></div>} subHeading={
                            "Go ahead, give it a try. Our hands-on learning environment means you'll be writing real code from your very first lesson."} ctaButton1={{ text: "Continue Lesson", to: "/signup", active: true }}
                        ctaButton2={{ text: "Learn More", to: "/signup", active: false }}
                        codeColor={"text-white"}
                        codeblock={`import React from "react";\n import CTAButton from "./Button";\nimport TypeAnimation from "react-type";\nimport { FaArrowRight } from "react-icons/fa";\n\nconst Home = () => {\nreturn (\n<div>Home</div>\n)\n}\nexport default Home;`} backgroundGradient={<div className="codeblock2 absolute"></div>} />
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
                            <h2>Get the skills you need for a <HighlightText text={"job that is in demand"} /> </h2>
                        </div>
                        {/* right section */}
                        <div className="flex flex-col items-start gap-10 lg:w-[40%]">
                            <p className='text-[16px]'>The modern StudyNotion is the dictates its own terms. Today, to be a competitive specialist requires more than professional skills.</p>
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
