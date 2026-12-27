import React from 'react'
import { useState } from 'react';
import { HomePageExplore } from '../../../data/homepage-explore';
import HighlightText from './HighlightText';
import CourseCard from './CourseCard';

const tabsName = [
    "Free",
    "New to Tech",
    "Most Popular",
    "Skill Paths",
    "Career Paths"
];

const ExploreMore = () => {
    const [currentTab, setCurrentTab] = useState(tabsName[0]);
    const [courses, setCourses] = useState(HomePageExplore[0].courses);
    const [currentCard, setCurrentCard] = useState(HomePageExplore[0].courses[0].heading); // verify will it work or not

    const setCard = (value) => {

        setCurrentTab(value);
        const courseValue = HomePageExplore.filter((course) => course.tag === value);
        setCourses(courseValue[0].courses);
        setCurrentCard(courseValue[0].courses[0].heading);
    }

    return (
        <div>
            {/* heading */}
            <div>
                <div className="text-4xl font-semibold text-center my-10">Unlock the <HighlightText text={"Power of Building"} />
                    <p className="text-center text-richblack-300 text-lg mt-1">
                        Learn to design, code, and deploy anything you can imagine
                    </p>
                </div>
            </div>

            {/* Tab Section */}
            <div className="hidden lg:flex gap-5 -mt-5 mx-auto w-max bg-richblack-800 text-richblack-200 p-1 rounded-full font-medium drop-shadow-[0_1.5px_rgba(255,255,255,0.25)]">
                {
                    tabsName.map((tab, index) => (
                        <div className={` text-[16px] flex flex-row items-center gap-2 ${currentTab === tab ? "bg-richblack-900 text-richblack-5 font-medium" : "text-richblack-200"} px-7 py-[7px] rounded-full transition-all duration-200 cursor-pointer hover:bg-richblack-900 hover:text-richblack-5`} key={index} onClick={() => setCard(tab)}>
                            {tab}
                        </div>
                    ))
                }
            </div>
            <div className="hidden lg:block lg:h-[200px]"></div>
            {/* card group */}
            <div className="lg:absolute gap-10 justify-center lg:gap-0 flex lg:justify-between flex-wrap w-full lg:bottom-[0] lg:left-[50%] lg:translate-x-[-50%] lg:translate-y-[50%] text-black lg:mb-0 mb-7 lg:px-0 px-3">
                {
                    courses.map((course, index) => (
                        <CourseCard key={index} courseData = {course} currentCard={currentCard} setCurrentCard={setCurrentCard} />
                    ))
                }
            </div>
        </div>
    )
}

export default ExploreMore
