import { BookOpen, SearchIcon, Star, Users } from "lucide-react";
import toast from "react-hot-toast";
import { fetchCourseCategories, getAllCourses } from '../services/operations/courseDetailsAPI';
import { useEffect, useState } from "react";
import CourseCard from "../components/core/coursePage/courseCard";

const Courses = () => {

    const [category, setCategory] = useState([]);
    const [activeTab, setActiveTab] = useState("All");
    const [allCourses, setAllCourses] = useState([]);
    const [courses, setCourses] = useState([]);

    const fetchAllCategories = async () => {
        try {
            const response = await fetchCourseCategories();
            setCategory(response);
        } catch (error) {
            toast.error(error.message || "Something went wrong!")
        }
    }

    const fetchAllCourses = async () => {
        try {
            const response = await getAllCourses();
            setAllCourses(response);
            setCourses(response);
            // console.log("courses are : ",response);
        } catch (error) {
            toast.error(error.message || "Something went wrong!")
        }
    }

    const handleCoursesByTab = (tag) => {
        setActiveTab(tag);
        if (tag === "All") {
            setCourses(allCourses);
        }
        else {
            const filteredCourse = allCourses?.filter((item) => item.category?.name === tag);
            setCourses(filteredCourse);
        }
    }

    useEffect(() => {
        fetchAllCategories();
        fetchAllCourses();
    }, [])

    return (
        <div className="min-h-screen w-full mx-auto gap-5 flex flex-col">
            {/* first section */}
            <div className="bg-richblack-800  pt-10 border-b border-richblack-700">
                <section className="w-11/12 mx-auto py-10 px-5 flex flex-col md:flex-row gap-y-4 md:gap-x-5 items-center justify-between">
                    {/* left side */}
                    <div className="flex flex-col gap-2 md:w-1/2">
                        <h1 className="text-4xl font-bold text-richblack-5">Explore All Courses</h1>
                        <p className="text-richblack-200 text-md">Master industry-relevant engineering, AI, cloud, and product design skills with Scholae's hands-on, mentor-led courses and interactive browser labs.</p>
                    </div>
                    {/* right side */}
                    <div className="flex items-center justify-center gap-5 text-richblack-5">
                        <p className="flex items-center justify-center gap-2 bg-richblack-900 px-4 py-1.5 text-sm rounded-xl border border-richblack-700"><BookOpen size={20} className="text-blue-200" /> 12+ Courses</p>
                        <p className="flex items-center justify-center gap-2 bg-richblack-900 px-4 py-1.5 text-sm rounded-xl border border-richblack-700"><Users size={20} className="text-caribbeangreen-200" /> 10K+ Students</p>
                        <p className="flex items-center justify-center gap-2 bg-richblack-900 px-4 py-1.5 text-sm rounded-xl border border-richblack-700"><Star size={20} className="text-yellow-100" fill="yellow" /> 4.5 <span><Star size={13} fill="white" /></span> Avg Rating</p>
                    </div>
                </section>
            </div>
            {/* second filter and explore section some for future update */}
            <section className="w-11/12 max-w-maxContent mx-auto p-5 flex flex-col gap-8">
                {/* search bar */}
                <div className="relative ">
                    <SearchIcon size={20} className="w-5 h-5 text-richblack-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input type="text" placeholder="Search courses by title, instructor, category, or tag (e.g. React, Python, DSA, AWS)..." className="w-full bg-richblack-800 border border-richblack-700 rounded-xl pl-12 pr-11 py-3.5 text-sm text-richblack-5 placeholder-richblack-300 focus:outline-none focus:border-yellow-100 transition-colors duration-200" />
                </div>
                {/* category list */}
                <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                        <button className={`text-richblack-400 bg-richblack-900 border border-richblack-700 rounded-xl px-4 py-2 text-sm transition-colors duration-200 cursor-pointer ${activeTab === "All" ? "bg-yellow-50 text-richblack-900 hover:bg-yellow-100" : ""}`} onClick={() => handleCoursesByTab("All")}>All</button>
                        {
                            category.map((item) => (
                                <button key={item._id} onClick={() => handleCoursesByTab(item.name)} className={`text-richblack-400 bg-richblack-900 border border-richblack-700 rounded-xl px-4 py-2 text-sm hover:border-yellow-100 transition-colors duration-200 cursor-pointer ${activeTab === item.name ? "bg-yellow-50 text-richblack-900 hover:bg-yellow-100 " : ""}`}>{item.name}</button>
                            ))
                        }
                    </div>
                </div>
                {/* filter courses by wishlist, enrolled all and search by course hardness level, price, new to old, rating all these will release in future update */}
                <div></div>
            </section>
            {/* courses list */}
            <section className="w-11/12 max-w-maxContent mx-auto p-5 pb-10">
                {
                    courses.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                            {courses.map((item) => (
                                <CourseCard key={item._id} course={item} />
                            ))}
                        </div>
                    ) : (
                        <div className="bg-richblack-800 border border-richblack-700 rounded-2xl p-12 text-center flex flex-col items-center justify-center">
                            <div className="w-16 h-16 rounded-2xl bg-richblack-900 border border-richblack-700 flex items-center justify-center text-richblack-200 mb-4">
                                <SearchIcon className="w-7 h-7" />
                            </div>
                            <h2 className="text-xl font-bold text-richblack-5">No courses found</h2>
                            <p className="text-sm text-richblack-300 mt-1.5 max-w-md">
                                We couldn&apos;t find any courses matching your current search or filter criteria.
                            </p>
                            <button type="button" onClick={() => handleCoursesByTab("All")} className="mt-5 px-5 py-2.5 rounded-xl bg-[#FFD60A] text-[#000814] font-bold text-sm hover:brightness-105 transition-all cursor-pointer">Clear All Filters</button>
                        </div>
                    )
                }
            </section>
        </div>
    )
}

export default Courses