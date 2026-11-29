
import { useEffect, useRef, useState } from "react";
import { AiOutlineDown } from "react-icons/ai";
import CourseSubSectionAccordion from "./CourseSubSectionAccordion";

const CourseAccordionBar = ({ course, isActive, handleIsActive }) => {

    const [active, setActive] = useState(false);
    const contentElement = useRef(null);
    const [sectionHeight, setSectionHeight] = useState(0);

    useEffect(() => {
        setActive(isActive?.includes(course?._id));
    }, [isActive])

    useEffect(() => {
        setSectionHeight(active ? contentElement?.current?.scrollHeight : 0);
    }, [active])

    return (
        <div className="overflow-hidden border border-solid border-richblack-600 bg-richblack-700 text-richblack-5 last:mb-0">
            <div className={`flex cursor-pointer items-start justify-between bg-opacity-20 px-7  py-6 transition-[0.3s]`} onClick={() => handleIsActive(course?._id)}>
                <div className="flex items-center gap-x-3">
                    <div className="flex items-center gap-2">
                        <AiOutlineDown className={`${isActive.includes(course?._id) ? "rotate-180" : "rotate-0"} transition-all duration-200`} />
                    </div>
                    <div>
                        <p>{course?.sectionName}</p>
                    </div>
                </div>
                <div className="space-x-4">
                    <span className="text-yellow-25">{`${course?.subSection?.length || 0} lecture(s)`}</span>
                </div>
            </div>

            <div ref={contentElement} className={`relative h-0 overflow-hidden bg-richblack-900 transition-[height] duration-[0.35s] ease-[ease]`} style={{ height: sectionHeight }}>
                <div className="text-textHead flex flex-col gap-2 px-7 py-6 font-semibold">
                    {
                        course?.subSection?.map((subSection, index) => (
                            <CourseSubSectionAccordion subSection={subSection} key={index} />
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default CourseAccordionBar;