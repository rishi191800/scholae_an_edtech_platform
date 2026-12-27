import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAdminDashboardData } from "../../../services/operations/profileAPI";
import { filterData } from "../../../data/adminData";
import { ArrowRight, BookOpenCheck, CirclePlay, Clock, GraduationCap, IndianRupee, Play, RefreshCw, TrendingDown, TrendingUp, User, UserCheck } from "lucide-react";
import { Chart as ChartJS, registerables } from "chart.js";
import { Doughnut, Line } from "react-chartjs-2";
import { deleteCourse, fetchCourseCategories } from "../../../services/operations/courseDetailsAPI";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

ChartJS.register(...registerables);

const AdminDashboard = () => {

    const [adminData, setAdminData] = useState({
        totalAmountEarned: 0,
        totalStudentsEnrolled: 0,
        totalInstructor: [],
        allPublishedCourse: [],
        allCourseDrafts: [],
        revenuePercentage: 0,
        revenueDifference: 0,
        currentMonthEarning: 0,
        pastMonthEarning: 0,
        analyticsChart: { labels: [], revenue: [], enrollments: [] },
    });
    const { token } = useSelector((state) => state.auth);
    const [filteredData, setFilteredData] = useState(filterData[0].name);
    const [analyticsGraphData, setAnalyticsGraphData] = useState("Revenue");
    const [categoryData, setCategoryData] = useState([]);
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleCourseStatus = async (courseId) => {
        setLoading(true);
        try {
            const response = await deleteCourse({ courseId: courseId }, token);
            if (response.success) {
                toast.success(response.message);
                fetchAdminData();
            } else {
                toast.error(response.message);
            }
        } catch (error) {
            toast.error(error);
        }
        setLoading(false);
    }

    const fetchAdminData = async () => {
        try {
            const response = await getAdminDashboardData(token, filteredData);
            setAdminData(response || {});
            const categoryResponse = await fetchCourseCategories();
            setCategoryData(categoryResponse || []);
        } catch (error) {
            // console.log("Error fetching admin data:", error);
        }
    };

    useEffect(() => {
        if (!token) return;
        fetchAdminData();
        // eslint-disable-next-line
    }, [token, filteredData]);

    const isRevenueChart = analyticsGraphData === "Revenue";
    const chartLabels = adminData?.analyticsChart?.labels || [];
    const chartValues = isRevenueChart ? adminData?.analyticsChart?.revenue || [] : adminData?.analyticsChart?.enrollments || [];

    const generateChartColors = (numberColors) => {
        const colors = [];
        for (let i = 0; i < numberColors; i++) {
            const color = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(
                Math.random() * 256
            )}, ${Math.floor(Math.random() * 256)})`
            colors.push(color)
        }
        return colors;
    };

    const lineChartData = {
        labels: chartLabels,
        datasets: [
            {
                label: isRevenueChart ? "Revenue (₹)" : "Enrollments",
                data: chartValues,
                borderColor: isRevenueChart ? "#FFD60A" : "#05BF8E",
                backgroundColor: isRevenueChart
                    ? "rgba(255, 214, 10, 0.15)"
                    : "rgba(5, 191, 142, 0.15)",
                fill: true,
                tension: 0.35,
                borderWidth: 2,
                pointRadius: 3,
                pointHoverRadius: 6,
                pointBackgroundColor: isRevenueChart ? "#FFD60A" : "#05BF8E",
                pointBorderColor: "#000814",
            },
        ],
    };

    const lineChartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
            mode: "index",
            intersect: false,
        },
        plugins: {
            legend: {
                display: true,
                labels: {
                    color: "#C5C7D4",
                },
            },
            tooltip: {
                backgroundColor: "#000814",
                borderColor: "#2C333F",
                borderWidth: 1,
                titleColor: "#F1F2FF",
                bodyColor: "#DBDDEA",
                callbacks: {
                    label: (context) => {
                        const value = context.parsed.y ?? 0;
                        return isRevenueChart
                            ? `Revenue: ₹${value.toLocaleString("en-IN")}`
                            : `Enrollments: ${value}`;
                    },
                },
            },
        },
        scales: {
            x: {
                grid: {
                    color: "rgba(44, 51, 63, 0.4)",
                },
                ticks: {
                    color: "#838894",
                    maxTicksLimit: 10,
                },
            },
            y: {
                beginAtZero: true,
                grid: {
                    color: "rgba(44, 51, 63, 0.6)",
                },
                ticks: {
                    color: "#838894",
                    precision: 0,
                    callback: (value) =>
                        isRevenueChart
                            ? `₹${Number(value).toLocaleString("en-IN")}`
                            : value,
                },
            },
        },
    };

    const doughnutData = {
        labels: categoryData.map((category) => category.name),
        datasets: [
            {
                data: categoryData.map((category) => category.courses.length),
                backgroundColor: generateChartColors(categoryData.length),
            },
        ],
    };

    if (loading) {
        return (
            <div className="w-full min-h-[calc(100vh-10rem)] flex items-center justify-center">
                <div className="w-16 h-16 border-4 border-richblack-500 border-t-yellow-50 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div>
            {/* top section of the admin dashboard */}
            <div className="flex items-center justify-between">
                <div className="text-richblack-5 flex flex-col gap-y-1">
                    <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                    <p className="text-richblack-200 text-sm tracking-wide">Welcome back, Admin. Here's what's happening across Scholae.</p>
                </div>
                {/* filter by days */}
                <div className="flex items-center gap-x-2">
                    <button type="button" onClick={() => token && fetchAdminData()} disabled={loading} className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-richblack-600 bg-richblack-800 px-4 py-3 text-sm font-semibold text-richblack-25 transition-all hover:border-caribbeangreen-200 hover:text-caribbeangreen-200 disabled:cursor-not-allowed disabled:opacity-40"><RefreshCw size={16} className={loading ? "animate-spin" : ""} /> Refresh</button>

                    <select name="filter" id="filter" value={filteredData} onChange={(e) => setFilteredData(e.target.value)} className="cursor-pointer rounded-lg border border-richblack-200 bg-richblack-800 px-3 py-2 text-richblack-50 focus:border-yellow-50 focus:outline-none">
                        {filterData.map((item) => (
                            <option key={item.id} value={item.name}>
                                Last {item.name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* section 2 stats section */}
            <section className="text-richblack-5 grid md:grid-cols-2 grid-cols-1 gap-6 py-5">
                {/* first row */}
                <div className="bg-richblack-800 border border-richblack-700 rounded-xl p-5 flex flex-col justify-between hover:border-richblack-600 transition-colors">
                    {/* top */}
                    <div className="flex items-center justify-between">
                        <p className="text-richblack-300 tracking-wide font-medium text-sm">Total Revenue</p>
                        <p className="flex justify-center items-center p-2 bg-yellow-50/10 rounded-lg"><IndianRupee className="text-yellow-50" size={20} /></p>
                    </div>
                    {/* bottom */}
                    <div className="flex flex-col justify-between mt-5 gap-y-1">
                        <h2 className="flex items-center font-bold text-2xl"><IndianRupee /> {(adminData.totalAmountEarned || 0).toLocaleString("en-IN")}</h2>
                        {
                            adminData.currentMonthEarning - adminData.pastMonthEarning > 0 ? (
                                <p className="flex items-center gap-x-2 text-caribbeangreen-200"><TrendingUp /> +{adminData.revenuePercentage}% from last {filteredData}</p>
                            ) : (
                                <p className="flex items-center gap-x-2  text-red-500"><TrendingDown /> -{adminData.revenueDifference}% from last {filteredData}</p>
                            )
                        }
                    </div>
                </div>

                {/* second row */}
                <div className="bg-richblack-800 border border-richblack-700 rounded-xl p-5 flex flex-col justify-between hover:border-richblack-600 transition-colors">
                    {/* top */}
                    <div className="flex items-center justify-between">
                        <p className="text-richblack-300 tracking-wide font-medium text-sm">Total Students</p>
                        <p className="flex justify-center items-center p-2 bg-caribbeangreen-200/10 rounded-lg"><GraduationCap className="text-caribbeangreen-200" size={20} /></p>
                    </div>
                    {/* bottom */}
                    <div className="flex flex-col justify-between mt-5 gap-y-1">
                        <h2 className="flex items-center font-bold text-2xl">{(adminData.totalStudentsEnrolled || 0).toLocaleString("en-IN")}</h2>
                        {
                            adminData.currentMonthEarning - adminData.pastMonthEarning > 0 ? (
                                <p className="flex items-center gap-x-2 text-caribbeangreen-200"><TrendingUp /> +{adminData.totalStudentsEnrolled}% active learners</p>
                            ) : (
                                <p className="flex items-center gap-x-2  text-red-500"><TrendingDown /> -{adminData.totalStudentsEnrolled}% active learners</p>
                            )
                        }
                    </div>
                </div>

                {/* third row */}
                <div className="bg-richblack-800 border border-richblack-700 rounded-xl p-5 flex flex-col justify-between hover:border-richblack-600 transition-colors">
                    {/* top */}
                    <div className="flex items-center justify-between">
                        <p className="text-richblack-300 tracking-wide font-medium text-sm">Total Instructor</p>
                        <p className="flex justify-center items-center p-2 bg-blue-200/10 rounded-lg"><UserCheck className="text-blue-200" size={20} /></p>
                    </div>
                    {/* bottom */}
                    <div className="flex flex-col justify-between mt-5 gap-y-1">
                        <h2 className="flex items-center font-bold text-2xl">{(adminData.totalInstructor?.length || 0).toLocaleString("en-IN")}</h2>
                        {
                            adminData.currentMonthEarning - adminData.pastMonthEarning > 0 ? (
                                <p className="flex items-center gap-x-2 text-caribbeangreen-200"><TrendingUp /> +{adminData.totalStudentsEnrolled}% verified Educators</p>
                            ) : (
                                <p className="flex items-center gap-x-2  text-red-500"><TrendingDown /> -{adminData.totalStudentsEnrolled}% unverified Educators</p>
                            )
                        }
                    </div>
                </div>

                {/* fourth row */}
                <div className="bg-richblack-800 border border-richblack-700 rounded-xl p-5 flex flex-col justify-between hover:border-richblack-600 transition-colors">
                    {/* top */}
                    <div className="flex items-center justify-between">
                        <p className="text-richblack-300 tracking-wide font-medium text-sm">Published Courses</p>
                        <p className="flex justify-center items-center p-2 bg-pink-200/10 rounded-lg"><BookOpenCheck className="text-pink-200" size={20} /></p>
                    </div>
                    {/* bottom */}
                    <div className="flex flex-col justify-between mt-5 gap-y-1">
                        <h2 className="flex items-center font-bold text-2xl">{(adminData.allPublishedCourse?.length || 0).toLocaleString("en-IN")}</h2>
                        {
                            adminData.currentMonthEarning - adminData.pastMonthEarning > 0 ? (
                                <p className="flex items-center gap-x-2 text-yellow-50"><Clock /> {adminData.allCourseDrafts?.length || 0} pending course</p>
                            ) : (
                                <p className="flex items-center gap-x-2  text-red-500"><Clock />{adminData.allCourseDrafts?.length || 0} pending course</p>
                            )
                        }
                    </div>
                </div>
            </section>

            {/* section 3 Analytics graph */}
            <section className="text-richblack-5 bg-richblack-800 border border-richblack-700 p-5 rounded-xl">
                {/* top section */}
                <div className="flex flex-wrap gap-4 justify-between items-center">
                    {/* first part */}
                    <div>
                        <p className="text-lg font-semibold">Platform Growth Analytics</p>
                        <p className="text-sm text-richblack-400">Performance over the last {filteredData}</p>
                    </div>
                    {/* second part */}
                    <div className="flex items-center justify-center gap-x-2 bg-richblack-900 p-1 rounded-xl border border-richblack-700 font-bold text-sm">
                        {/* button revenue */}
                        <button type="button" className={`flex items-center gap-x-2 cursor-pointer p-2 rounded-lg transition-all duration-200 ${analyticsGraphData === "Revenue" ? "bg-yellow-50 text-richblack-900" : "text-richblack-500"}`} onClick={() => setAnalyticsGraphData("Revenue")}>Revenue (₹)</button>
                        {/* button enrollments */}
                        <button type="button" className={`flex items-center gap-x-2 cursor-pointer p-2 rounded-lg transition-all duration-200 ${analyticsGraphData === "Enrollment" ? "bg-caribbeangreen-200 text-richblack-900" : "text-richblack-500"}`} onClick={() => setAnalyticsGraphData("Enrollment")}>Enrollment</button>
                    </div>
                </div>

                {/* graph section */}
                <div className="relative mt-6 h-[320px] w-full">
                    <Line key={analyticsGraphData} data={lineChartData} options={lineChartOptions} />
                </div>
            </section>

            {/* section 4 donut Chart section */}
            <section className="text-richblack-5 bg-richblack-800 border border-richblack-700 p-5 mt-5 rounded-xl">
                {/* first part */}
                <div>
                    <p className="font-semibold text-lg">Courses by Category</p>
                    <p className="text-sm text-richblack-400">Distribution across top domains</p>
                </div>

                {/* second part donut */}
                <div className="lg:h-[50vh] lg:w-[50vh] mx-auto">
                    <Doughnut data={doughnutData} options={{
                        maintainAspectRatio: false,
                        responsive: true,
                        plugins: {
                            legend: {
                                position: "bottom",
                            },
                        },
                    }} />
                </div>
            </section>

            {/* section 5 pending and approvals courses */}
            <section className="text-richblack-5 bg-richblack-800 border border-richblack-700 mt-5 rounded-xl">
                {/* top section */}
                <div className="flex flex-wrap justify-between border-b border-richblack-700 p-5">
                    {/* first part */}
                    <div>
                        <p className="text-lg font-semibold">Pending Course Approvals</p>
                        <p className="text-sm text-richblack-400">Review instructor submissions before publishing to the catalog</p>
                    </div>

                    {/* second part */}
                    <div className="text-yellow-50 flex items-center justify-center gap-x-1">
                        <Link to={"/panel/admin/manageCourses"} className="hover:underline cursor-pointer transition-all duration-200">View All Courses</Link>
                        <ArrowRight size={20} className="transition-all duration-200 cursor-pointer hover:translate-x-2" />
                    </div>
                </div>

                {/* bottom section */}
                <div>
                    {
                        adminData.allCourseDrafts.length === 0 || null ? (
                            <p className="text-richblack-500 flex items-center justify-center p-5">No pending courses</p>
                        ) : (
                            adminData?.allCourseDrafts?.slice(0, 5).map((course) => (
                                <div key={course?._id} className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-richblack-700 hover:bg-richblack-700/30 transition-colors duration-200">
                                    {/* first Part */}
                                    <div className="flex items-center gap-x-3">
                                        {/* video icon section */}
                                        <div className="p-2 bg-richblack-900 rounded-lg w-10 h-10 flex justify-center items-center border border-richblack-700 shrink-0"><CirclePlay size={20} className="text-yellow-50" /></div>

                                        {/* course name and instructor */}
                                        <div className="">
                                            <p className="text-lg font-semibold">{course?.courseName}</p>
                                            <p className="text-sm text-richblack-400">By <span className="font-bold text-richblack-300">{course?.instructor?.firstName} {course?.instructor?.lastName}</span> - {course?.category?.name} - <span className="text-yellow-50">₹{(course?.price || 0).toLocaleString("en-IN")}</span></p>
                                        </div>
                                    </div>

                                    {/* second part */}
                                    <div className="flex items-center justify-center gap-5 text-sm">
                                        {/* approved button */}
                                        <button className="p-2 px-3 text-caribbeangreen-200 bg-caribbeangreen-200/15 border-caribbeangreen-200/30 hover:bg-caribbeangreen-200 transition-colors duration-200 font-semibold cursor-pointer hover:text-richblack-900 rounded-lg" onClick={() => navigate("/panel/admin/manageCourses")}>Verify Course</button>
                                        {/* reject button */}
                                        <button className="px-3 py-2 rounded-lg bg-pink-200/15 text-pink-200 border border-pink-200/30 font-semibold hover:bg-pink-200 hover:text-richblack-900 transition-colors cursor-pointer" onClick={() => handleCourseStatus(course?._id)}>Reject</button>
                                    </div>
                                </div>
                            ))
                        )
                    }
                </div>
            </section>
        </div>
    );
};

export default AdminDashboard;