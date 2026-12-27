import { RefreshCw, SearchIcon, Trash2Icon } from "lucide-react"
import { useEffect, useMemo, useState } from "react";
import { manageCoursesFilterData } from "../../../data/adminData";
import { Table, Tbody, Td, Th, Thead, Tr } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css"
import { useDispatch, useSelector } from "react-redux";
import { getAdminDashboardData } from "../../../services/operations/profileAPI";
import toast from "react-hot-toast";
import { changeCourseStatus, deleteCourse } from '../../../services/operations/courseDetailsAPI'

const ManageCourses = () => {
    const dispatch = useDispatch();
    const [filterButton, setFilterButton] = useState(manageCoursesFilterData[0].name);
    const [searchQuery, setSearchQuery] = useState("");
    const { token } = useSelector((state) => state.auth);
    const { allCourses, filter: filteredData, loading } = useSelector((state) => state.admin);

    const fetchAdminData = async () => {
        try {
            await getAdminDashboardData(token, filteredData, dispatch);
        } catch (error) {
            // console.log("Error fetching admin data:", error);
        }
    };

    const courses = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        return (allCourses || []).filter((course) => {
            const matchesStatus = filterButton === "All" || course?.status === filterButton;
            if (!matchesStatus) return false;
            if (!query) return true;
            return (
                course?.courseName?.toLowerCase().includes(query) ||
                course?.instructor?.firstName?.toLowerCase().includes(query) ||
                course?.instructor?.lastName?.toLowerCase().includes(query) ||
                course?.category?.name?.toLowerCase().includes(query)
            );
        });
    }, [allCourses, filterButton, searchQuery]);

    const onChangeHandler = (event) => {
        setSearchQuery(event.target.value);
    };

    const onClickFilterHandler = (value) => {
        setFilterButton(value);
    };

    const onHandleCourseStatus = async (courseId, courseStatus) => {
        try {
            const response = await changeCourseStatus({ courseId: courseId, status: courseStatus }, token);
            // console.log("Change course Status response ", response);
            await fetchAdminData();
        } catch (error) {
            // console.log(error);
            toast.error(error?.message || "Failed to update course status");
        }
    };

    const onHandleDeleteCourse = async (courseId) => {
        try {
            await deleteCourse({ courseId: courseId }, token);
            await fetchAdminData();
        } catch (error) {
            // console.log(error);
            toast.error(error?.message || "Failed to delete course");
        }
    };

    useEffect(() => {
        if (!token || allCourses?.length > 0) return;
        getAdminDashboardData(token, filteredData, dispatch);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [token]);

    if (loading) {
        return (
            <div className="w-full min-h-[calc(100vh-10rem)] flex items-center justify-center">
                <div className="w-16 h-16 border-4 border-richblack-500 border-t-yellow-50 rounded-full animate-spin"></div>
            </div>
        );
    }
    // // console.log("admin data is ", adminData);
    return (
        <div className="text-richblack-5 flex flex-col gap-y-5">
            {/* top section */}
            <section className="flex flex-wrap gap-y-4 items-center justify-between">
                {/* heading */}
                <div>
                    <h1 className="text-3xl font-bold">Manage Courses</h1>
                    <p className="text-sm text-richblack-300">Inspect, approve, unpublish, or remove courses on the platform.</p>
                </div>
                <button type="button" onClick={() => token && fetchAdminData()} disabled={loading} className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-richblack-600 bg-richblack-800 px-4 py-3 text-sm font-semibold text-richblack-25 transition-all hover:border-caribbeangreen-200 hover:text-caribbeangreen-200 disabled:cursor-not-allowed disabled:opacity-40"><RefreshCw size={16} className={loading ? "animate-spin" : ""} /> Refresh</button>
            </section>

            {/* search and filter section */}
            <section className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-richblack-800 border border-richblack-700 p-4 rounded-xl">
                {/* input box with search logo */}
                <div className="relative flex flex-1 max-w-md items-center gap-x-3 rounded-lg">
                    <SearchIcon size={15} className="w-4 h-4 text-richblack-300 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input type="text" value={searchQuery} placeholder="Search by title, courses, category or instructor" className="w-full bg-richblack-900 border border-richblack-700 rounded-lg pl-10 pr-4 py-2 text-sm text-richblack-5 placeholder-richblack-300 focus:outline-none focus:border-yellow-50" onChange={onChangeHandler} />
                </div>
                {/* filter button */}
                <div className="flex flex-wrap items-center gap-3">
                    {
                        manageCoursesFilterData.map((data) => (
                            <button key={data.id} onClick={() => onClickFilterHandler(data.name)} className={`${filterButton === data.name ? "bg-yellow-50 text-richblack-900 scale-105" : "bg-richblack-700 hover:bg-richblack-600 text-richblack-100"} px-4 py-2 rounded-lg text-sm font-bold transition-colors duration-200 cursor-pointer`}>{data.name}</button>
                        ))
                    }
                </div>
            </section>

            {/* table section */}
            <section className="bg-richblack-800 border border-richblack-700 rounded-2xl overflow-hidden shadow-lg">
                {allCourses?.length > 0 ? (
                    <div className="overflow-x-auto">
                        <Table className="w-full text-left border-collapse">
                            {/* Table Header */}
                            <Thead>
                                <Tr className="bg-richblack-900/80 border-b border-richblack-700">
                                    <Th className="py-5 px-5 text-xs font-semibold uppercase tracking-wider text-richblack-300">
                                        Course
                                    </Th>
                                    <Th className="py-5 px-4 text-xs font-semibold uppercase tracking-wider text-richblack-300">
                                        Instructor
                                    </Th>
                                    <Th className="py-5 px-4 text-xs font-semibold uppercase tracking-wider text-richblack-300">
                                        Category
                                    </Th>
                                    <Th className="py-5 px-4 text-xs font-semibold uppercase tracking-wider text-richblack-300">
                                        Price
                                    </Th>
                                    <Th className="py-5 px-4 text-xs font-semibold uppercase tracking-wider text-richblack-300">
                                        Enrolled
                                    </Th>
                                    <Th className="py-5 px-4 text-xs font-semibold uppercase tracking-wider text-richblack-300">
                                        Status
                                    </Th>
                                    <Th className="py-5 px-5 text-xs font-semibold uppercase tracking-wider text-richblack-300 text-right">
                                        Actions
                                    </Th>
                                </Tr>
                            </Thead>

                            {/* Table Body */}
                            {
                                courses?.length > 0 ? (
                                    courses.map((course) => (
                                        <Tbody key={course._id}>
                                            <Tr className="border-b border-richblack-700/70 hover:bg-richblack-700/40 transition-colors duration-200 group">
                                                {/* Course */}
                                                <Td className="py-4 px-5">
                                                    <div className="flex items-center gap-x-3 min-w-[220px]">
                                                        <img className="h-12 w-12 object-cover rounded-xl border border-richblack-600 shadow-sm" src={course?.thumbnail} alt={course?.courseName} />

                                                        <div className="flex flex-col gap-1">
                                                            <p className="text-sm font-semibold text-richblack-5 group-hover:text-yellow-50 transition-colors">
                                                                {course?.courseName}
                                                            </p>
                                                            <p className="text-xs text-richblack-400">
                                                                Course ID: {course?._id?.slice(-6)}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </Td>

                                                {/* Instructor */}
                                                <Td className="py-4 px-4">
                                                    <div className="flex items-center gap-2 min-w-[140px]">
                                                        <div className="w-8 h-8 rounded-full bg-richblack-600 flex items-center justify-center text-xs font-bold text-yellow-50">
                                                            {course?.instructor?.firstName?.charAt(0)}
                                                        </div>
                                                        <p className="text-sm text-richblack-100">
                                                            {course?.instructor?.firstName}{" "}
                                                            {course?.instructor?.lastName}
                                                        </p>
                                                    </div>
                                                </Td>

                                                {/* Category */}
                                                <Td className="py-4 px-4">
                                                    <span className="text-xs px-3 py-1.5 rounded-lg bg-richblack-700 text-richblack-200 border border-richblack-600 whitespace-nowrap">
                                                        {course?.category?.name}
                                                    </span>
                                                </Td>

                                                {/* Price */}
                                                <Td className="py-4 px-4">
                                                    <p className="text-sm font-semibold text-richblack-5 whitespace-nowrap">
                                                        ₹{(course?.price || 0).toLocaleString("en-IN")}
                                                    </p>
                                                </Td>

                                                {/* Enrolled */}
                                                <Td className="py-4 px-4">
                                                    <div className="flex items-center gap-2 text-sm text-richblack-200">
                                                        <span className="font-semibold">
                                                            {course?.studentsEnrolled?.length || 0}
                                                        </span>
                                                        <span className="text-xs text-richblack-400">
                                                            students
                                                        </span>
                                                    </div>
                                                </Td>

                                                {/* Status */}
                                                <Td className="py-4 px-4">
                                                    <span
                                                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${course?.status === "Published" ? "bg-caribbeangreen-200/10 text-caribbeangreen-200" : course?.status === "Draft" ? "bg-richblack-600 text-richblack-200" : "bg-yellow-200/10 text-yellow-200"}`}>
                                                        <span className={`w-1.5 h-1.5 rounded-full ${course?.status === "Published" ? "bg-caribbeangreen-200" : course?.status === "Draft" ? "bg-richblack-300" : "bg-yellow-200"}`} />
                                                        {course?.status}
                                                    </span>
                                                </Td>

                                                {/* Actions */}
                                                <Td className="py-4 px-5">
                                                    <div className="flex items-center justify-end gap-2 min-w-[140px]">
                                                        <button className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer ${course?.status === "Published" ? "bg-richblack-700 text-richblack-200 hover:bg-richblack-600" : "bg-caribbeangreen-200/10 text-caribbeangreen-200 hover:bg-caribbeangreen-200 hover:text-richblack-900"}`} onClick={() => onHandleCourseStatus(course?._id, course?.status)}>
                                                            {course?.status === "Published" ? "Unpublish" : course?.status === "Draft" ? "Approve" : "Approve"}
                                                        </button>
                                                        <button title="Delete course" className="p-2 rounded-lg bg-richblack-700 text-richblack-300 hover:bg-pink-200/10 hover:text-pink-200 transition-all duration-200 cursor-pointer" onClick={() => onHandleDeleteCourse(course?._id)}>
                                                            <Trash2Icon size={16} />
                                                        </button>
                                                    </div>
                                                </Td>
                                            </Tr>
                                        </Tbody>
                                    ))
                                ) : (
                                    <Tbody>
                                        <Tr>
                                            <Td colSpan={7} className="py-8 text-center">
                                                <div className="flex flex-col items-center justify-center">
                                                    <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-richblack-700 border border-richblack-600 mb-4">
                                                        <SearchIcon size={30} className="text-richblack-300" />
                                                    </div>
                                                    <h3 className="text-xl font-semibold text-richblack-100 mb-2">No Courses Found</h3>
                                                    <p className="text-sm text-richblack-400 max-w-md">
                                                        There are currently no courses available. Click the "Create Course" button to add a new course and get started.
                                                    </p>
                                                </div>
                                            </Td>
                                        </Tr>
                                    </Tbody>
                                )
                            }
                        </Table>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-16 gap-3">
                        <div className="p-4 rounded-full bg-richblack-700">
                            <SearchIcon size={28} className="text-richblack-300" />
                        </div>
                        <h3 className="text-lg font-semibold text-richblack-100">
                            No courses found
                        </h3>

                        <p className="text-sm text-richblack-400">
                            There are no courses available in this category.
                        </p>
                    </div>
                )}
            </section>
        </div>
    )
}

export default ManageCourses