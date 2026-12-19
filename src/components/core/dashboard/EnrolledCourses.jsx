import { useEffect, useState } from "react";
import { useSelector } from "react-redux"
import { getUserEnrolledCourses } from "../../../services/operations/profileAPI";
import ProgressBar from "@ramonak/react-progress-bar";
import { useNavigate } from "react-router-dom";

const EnrolledCourses = () => {
    const navigate = useNavigate();
    const { token } = useSelector((state) => state.auth);
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [loading, setLoading] = useState(false);

    const getEnrolledCourses = async () => {
        setLoading(true);
        try {
            const courses = await getUserEnrolledCourses(token);
            const filterPublishCourse = (courses || []).filter((ele) => ele.status !== "Draft")
            setEnrolledCourses(filterPublishCourse);
        } catch (error) {
            console.log("Unable to fetch enrolled courses", error.message);
        }
        setLoading(false);
    }
    useEffect(() => {
        getEnrolledCourses();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    if (loading) {
        return (
            <div className="w-full min-h-[calc(100vh-10rem)] flex items-center justify-center">
                <div className="w-16 h-16 border-4 border-richblack-500 border-t-yellow-50 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <>
            <div className="text-3xl text-richblack-50">Enrolled Courses</div>
            {
                loading ? (<div className="grid min-h-[calc(100vh-3.5rem)] place-items-center"><div className="spinner"></div></div>) : !enrolledCourses?.length ? (<div className="grid h-[10vh] w-full place-content-center text-richblack-5">You have not enrolled in any courses yet.</div>) : (
                    <div className="my-8 text-richblack-5">
                        <div className="flex rounded-t-lg bg-richblack-500">
                            <p className="w-[45%] px-5 py-3">Course Name</p>
                            <p className="w-1/4 px-2 py-3">Duration</p>
                            <p className="flex-1 px-2 py-3">Progress</p>
                        </div>
                        {/* course card starts here */}
                        {
                            enrolledCourses.map((course, index, arr) => (
                                <div key={index} className={`flex items-center border border-richblack-700 ${index === arr.length - 1 ? "rounded-b-lg" : "rounded-none"}`}>
                                    <div className="flex w-[45%] cursor-pointer items-center gap-4 px-5 py-3" onClick={() => { navigate(`/view-course/${course?._id}/section/${course.courseContent?.[0]?._id}/sub-section/${course.courseContent?.[0]?.subSection?.[0]?._id}`) }}>
                                        {/* thumbnail */}
                                        <img src={course?.thumbnail} alt="thumbnail" className="h-14 w-14 rounded-lg object-cover" />
                                        <div className="flex max-w-xs flex-col gap-2">
                                            <p className="font-semibold">{course.courseName}</p>
                                            <p className="text-xs text-richblack-300">
                                                {course?.courseDescription?.length > 50
                                                    ? `${course.courseDescription.slice(0, 50)}...`
                                                    : course?.courseDescription || "No description available"}
                                            </p>

                                        </div>
                                    </div>
                                    <div className="w-1/4 px-2 py-3">{course.totalDuration}</div>
                                    <div className="flex flex-1 flex-col gap-2 px-4 py-3">
                                        <div className="flex items-center justify-between">
                                            <p className="text-sm font-medium text-richblack-200">
                                                Course Progress
                                            </p>
                                            <p className="text-sm font-bold text-green-400">
                                                {Math.round(course?.progressPercentage || 0)}%
                                            </p>
                                        </div>
                                        <div className="h-3 w-full overflow-hidden rounded-full bg-richblack-700">
                                            <div className="h-full rounded-full bg-gradient-to-r from-green-600 via-green-500 to-emerald-400 transition-all duration-700 ease-out"
                                                style={{width: `${Math.min(100, Math.max(0, Number(course?.progressPercentage) || 0))}%`}}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                )
            }
        </>
    )
}

export default EnrolledCourses