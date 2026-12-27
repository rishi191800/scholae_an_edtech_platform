import { useEffect, useState } from "react";
import { adminSidebarLinks } from "../../../data/adminData";
import { useDispatch, useSelector } from "react-redux";
import { matchPath, NavLink, useLocation, useNavigate } from "react-router-dom";
import { MdMenuOpen, MdDashboard, MdFolder, MdLibraryBooks, MdPeople, MdCurrencyRupee, MdMessage, MdSettings, MdArrowBack } from "react-icons/md";
import { fetchInstructorCourses } from "../../../services/operations/courseDetailsAPI";
import { getAdminDashboardData } from '../../../services/operations/profileAPI';

const IconMapping = { MdDashboard: MdDashboard, MdFolder: MdFolder, MdLibraryBooks: MdLibraryBooks, MdPeople: MdPeople, MdCurrencyRupee: MdCurrencyRupee, MdMessage: MdMessage, MdSettings: MdSettings, MdArrowBack: MdArrowBack };

const AdminSidebar = () => {
    const [activeMenu, setActiveMenu] = useState(true);
    const [activeTab, setActiveTab] = useState(adminSidebarLinks[0].name);
    const { token } = useSelector((state) => state.auth);

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(false);
    const [courses, setCourses] = useState([]);

    // to find number of draft courses
    const pending = courses?.filter((course) => course.status === "Pending Review");

    const matchRoute = (route) => {
        return matchPath({ path: route }, location.pathname);
    }

    const fetchAdminData = async () => {
        setLoading(true);
        try {
            const result = await getAdminDashboardData(token);

            setCourses(result.allCourse);
        } catch (error) {
            // console.log("Error fetching admin data:", error);
        }
        setLoading(false);
    };

    useEffect(() => {
        if (!token) return;
        fetchAdminData();
    }, [token]);


    return (
        <div className={`${activeMenu ? "w-[220px]" : "w-[60px] px-3"} relative flex h-[calc(100vh-3.5rem)] shrink-0 flex-col transition-all duration-300 ease-in-out border-r border-richblack-700 bg-richblack-800 py-10`}>
            {/* Toggle Button */}
            <button onClick={() => setActiveMenu(!activeMenu)} className="absolute right-1 top-2 cursor-pointer"><MdMenuOpen className="text-richblack-5" size={25} />
            </button>

            {/* Sidebar Content */}
            {activeMenu ? (
                <div className="flex flex-col space-y-1">
                    <p className="text-richblack-50 p-3 text-sm font-semibold tracking-wider">ADMIN CONSOLE</p>
                    {adminSidebarLinks.map((link) => {
                        const Icon = IconMapping[link.icon];
                        return (
                            link.name !== "Go Back" && link.name !== "Manage Courses" ? (
                                <NavLink key={link.id} to={link.path} onClick={() => matchRoute(link.path)} className={`relative ${matchRoute(link.path) ? "bg-yellow-100/15 text-yellow-100" : "bg-transparent hover:bg-richblack-700/60 text-richblack-300 hover:text-richblack-5"} px-5 py-2.5 flex items-center gap-2 text-sm duration-200 transition-colors cursor-pointer`}>
                                    {/* span for vertical line */}
                                    <span className={`${matchRoute(link.path) ? "" : "hidden"} absolute left-0 top-0 h-full w-0.5 bg-yellow-50`}></span>
                                    {Icon && <Icon className="w-4 h-4 shrink-0" size={25} />}
                                    {activeMenu && (
                                        <span className="whitespace-nowrap">{link.name}</span>
                                    )}
                                </NavLink>
                            ) : (
                                link.name === "Manage Courses" ? (
                                    <NavLink key={link.id} to={link.path} onClick={() => matchRoute(link.path)} className={`relative ${matchRoute(link.path) ? "bg-yellow-100/15 text-yellow-100" : "bg-transparent hover:bg-richblack-700/60 text-richblack-300 hover:text-richblack-5"} px-5 py-2.5 flex items-center gap-2 text-sm duration-200 transition-colors cursor-pointer`}>
                                        {/* span for vertical line */}
                                        <span className={`${matchRoute(link.path) ? "" : "hidden"} absolute left-0 top-0 h-full w-0.5 bg-yellow-50`}></span>
                                        {Icon && <Icon className="w-4 h-4 shrink-0" size={25} />}
                                        {activeMenu && (
                                            <div className="flex items-center justify-between w-full">
                                                <p className="whitespace-nowrap">{link.name}</p>
                                                <p className={`${pending.length > 0 && "text-yellow-5 bg-yellow-200/20"} p-1 rounded-full w-6 h-6 flex items-center justify-center`}>{pending.length > 0 && pending.length}</p>
                                            </div>
                                        )}
                                    </NavLink>
                                ) : (
                                    <button key={link.id} onClick={() => navigate("/dashboard/my-profile")} className={`${activeTab === link.name ? "bg-yellow-50/15 text-yellow-50" : "bg-transparent text-richblack-300"} px-5 py-2.5 flex items-center gap-2 text-sm hover:bg-richblack-700/60 hover:text-richblack-5 duration-200 transition-colors cursor-pointer`}>
                                        {Icon && <Icon className="w-4 h-4 shrink-0" size={25} />}
                                        {activeMenu && (
                                            <span className="whitespace-nowrap">{link.name}</span>
                                        )}
                                    </button>
                                )
                            )
                        )
                    })}
                </div>
            ) : (
                <div className="flex flex-col gap-y-5 mt-5">
                    {
                        adminSidebarLinks.map((link) => {
                            const Icon = IconMapping[link.icon];
                            return link.name !== "Go Back" ? (
                                <NavLink key={link.id} to={link.path} onClick={() => matchRoute(link.path)} className={`flex items-center justify-center w-8 h-8 p-2 rounded-xl cursor-pointer transition-all duration-200 ${matchRoute(link.path) ? "bg-yellow-100/15 text-yellow-100" : "bg-richblack-900 text-richblack-300"}`} ><Icon size={25} /></NavLink>
                            ) : (
                                <button key={link.id} onClick={() => navigate("/dashboard/my-profile")} className={`flex items-center justify-center w-8 h-8 p-2 rounded-xl cursor-pointer text-richblack-300 bg-richblack-900`} ><Icon size={25} /></button>
                            )
                        })
                    }
                </div>
            )
            }
        </div>
    );
};

export default AdminSidebar;