
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { manageUserFilterData } from "../../../data/adminData";
import { getAdminDashboardData } from "../../../services/operations/profileAPI";
import { RefreshCw, SearchIcon, Trash2Icon } from "lucide-react";
import { Table, Tbody, Td, Th, Thead, Tr } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css";
import { changeUserStatus } from "../../../services/operations/profileAPI";
import toast from "react-hot-toast";

const ManageUsers = () => {
    const dispatch = useDispatch();
    const { token } = useSelector((state) => state.auth);
    const { studentData, adminData, filter } = useSelector((state) => state.admin);

    const [active, setActive] = useState(manageUserFilterData[0].name);
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(false);

    // Fetch users
    useEffect(() => {
        if (!token) return;

        const students = studentData || [];
        const instructors = adminData?.totalInstructor || [];

        if (students.length === 0 && instructors.length === 0) {
            getAdminDashboardData(token, filter, dispatch);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [token, dispatch]);

    // Combine student and instructor data
    const allUser = useMemo(() => {
        const students = studentData || [];
        const instructors = adminData?.totalInstructor || [];

        return [...students, ...instructors];
    }, [studentData, adminData]);

    // Filter users based on role and search
    const filteredUsers = useMemo(() => {

        let users = [];

        if (active === "Students") {
            users = studentData || [];
        }
        else if (active === "Instructors") {
            users = adminData?.totalInstructor || [];
        }
        else {
            users = allUser;
        }

        const query = searchQuery.trim().toLowerCase();

        if (!query) return users;

        return users.filter((user) => {

            const fullName =
                `${user?.firstName || ""} ${user?.lastName || ""}`.toLowerCase();

            const email = (user?.email || "").toLowerCase();

            return (
                fullName.includes(query) ||
                email.includes(query)
            );
        });

    }, [active, searchQuery, studentData, adminData, allUser]);

    const onChangeHandler = async (userId, status) => {
        setLoading(true);
        // console.log("userId, status", userId, status);
        const response = await changeUserStatus({ userId: userId, status: status }, token);
        if (!response) {
            toast.error("user Status could not be updated");
        }
        await getAdminDashboardData(token, filter, dispatch);
        setLoading(false);
    }

    if (loading) {
        return (
            <div className="w-full min-h-[calc(100vh-10rem)] flex items-center justify-center">
                <div className="w-16 h-16 border-4 border-richblack-500 border-t-yellow-50 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="text-richblack-5 flex flex-col gap-8">

            {/* Heading */}
            <section className="flex flex-wrap  gap-y-4 items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Manage Users</h1>
                    <p className="text-sm text-richblack-300">Manage Students and Instructors, roles, and account statuses.</p>
                </div>
                <button type="button" onClick={() => token && getAdminDashboardData(token, filter, dispatch)} disabled={loading} className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-richblack-600 bg-richblack-800 px-4 py-3 text-sm font-semibold text-richblack-25 transition-all hover:border-caribbeangreen-200 hover:text-caribbeangreen-200 disabled:cursor-not-allowed disabled:opacity-40"><RefreshCw size={16} className={loading ? "animate-spin" : ""} /> Refresh</button>
            </section>

            {/* Filter and Search */}
            <section className="bg-richblack-800 px-4 py-3 rounded-xl border border-richblack-700">

                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">

                    {/* Filter buttons */}
                    <div className="flex flex-wrap items-center justify-center gap-2 bg-richblack-900 px-1 py-1 rounded-xl border border-richblack-700">

                        {manageUserFilterData.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActive(item.name)}
                                className={`px-3 py-2 rounded-lg transition-colors duration-200 cursor-pointer text-sm ${active === item.name ? "bg-yellow-50 text-richblack-900 font-semibold" : "text-richblack-300 hover:text-richblack-5"}`}>
                                {item.name}
                            </button>
                        ))}
                    </div>

                    {/* Search */}
                    <div className="relative text-richblack-300 w-full sm:w-[30vw]">

                        <SearchIcon
                            size={20}
                            className="absolute left-3 top-1/2 -translate-y-1/2"
                        />

                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search by name or email"
                            className="text-richblack-5 bg-richblack-900 border border-richblack-700 rounded-lg p-2 w-full pl-10 focus:outline-none focus:border-yellow-50"
                        />

                    </div>

                </div>
            </section>

            {/* Users Table */}
            <section className="bg-richblack-800 border border-richblack-700 rounded-2xl overflow-hidden shadow-lg">

                {filteredUsers.length > 0 ? (

                    <div className="overflow-x-auto">

                        <Table className="w-full text-left border-collapse">
                            <Thead>
                                <Tr className="bg-richblack-900/80 border-b border-richblack-700">

                                    <Th className="py-5 px-5 text-xs font-semibold uppercase tracking-wider text-richblack-300">
                                        User
                                    </Th>

                                    <Th className="py-5 px-4 text-xs font-semibold uppercase tracking-wider text-richblack-300">
                                        Role
                                    </Th>

                                    <Th className="py-5 px-4 text-xs font-semibold uppercase tracking-wider text-richblack-300">
                                        Joined Date
                                    </Th>

                                    <Th className="py-5 px-4 text-xs font-semibold uppercase tracking-wider text-richblack-300">
                                        Status
                                    </Th>

                                    <Th className="py-5 px-5 text-xs font-semibold uppercase tracking-wider text-richblack-300 text-right">
                                        Actions
                                    </Th>

                                </Tr>
                            </Thead>

                            <Tbody>

                                {filteredUsers.map((user) => (

                                    <Tr
                                        key={user._id}
                                        className="border-b border-richblack-700/70 hover:bg-richblack-700/40 transition-colors duration-200 group"
                                    >

                                        {/* User */}
                                        <Td className="py-4 px-5">

                                            <div className="flex items-center gap-x-3 min-w-[220px]">

                                                {
                                                    user?.image ? (
                                                        <img className="h-12 w-12 object-cover rounded-xl border border-richblack-600 shadow-sm" src={user?.image} alt={user?.firstName} draggable={false} />
                                                    ) : (<div className="w-12 h-12 flex items-center justify-center bg-richblack-900 rounded-xl shadow-sm">
                                                        <p className="text-yellow-50 text-xl">{user?.firstName[0].toUpperCase()}{user?.lastName[0].toUpperCase()}</p>
                                                    </div>)
                                                }

                                                <div className="flex flex-col gap-1">

                                                    <p className="text-sm font-semibold text-richblack-5 group-hover:text-yellow-50 transition-colors">
                                                        {user?.firstName} {user?.lastName}
                                                    </p>

                                                    <p className="text-xs text-richblack-400">
                                                        {user?.email}
                                                    </p>

                                                </div>

                                            </div>

                                        </Td>

                                        {/* Role */}
                                        <Td className="py-4 px-4">

                                            <span className={`text-xs px-3 py-1.5 rounded-lg border whitespace-nowrap ${user?.accountType === "Instructor"
                                                ? "bg-yellow-200/10 text-yellow-200 border-yellow-200/20"
                                                : "bg-caribbeangreen-200/10 text-caribbeangreen-200 border-caribbeangreen-200/20"
                                                }`}>
                                                {user?.accountType}
                                            </span>

                                        </Td>

                                        {/* Joined Date */}
                                        <Td className="py-4 px-4">

                                            <span className="text-xs px-3 py-1.5 rounded-lg bg-richblack-700 text-richblack-200 border border-richblack-600 whitespace-nowrap">
                                                {user?.createdAt
                                                    ? new Date(user.createdAt).toLocaleDateString("en-IN")
                                                    : "N/A"}
                                            </span>

                                        </Td>

                                        {/* Status */}
                                        <Td className="py-4 px-4">

                                            <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold ${user?.status === "Active"
                                                ? "bg-caribbeangreen-200/10 text-caribbeangreen-200"
                                                : "bg-pink-200/10 text-pink-200"
                                                }`}>
                                                {user?.status || "Unknown"}
                                            </span>

                                        </Td>

                                        {/* Actions */}
                                        <Td className="py-4 px-5">

                                            <div className="flex items-center justify-end gap-2 min-w-[140px]">

                                                <button className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer ${user?.status === "Active" ? "bg-pink-200/10 text-pink-200 hover:bg-pink-200 hover:text-richblack-900" : "bg-caribbeangreen-200/10 text-caribbeangreen-200 hover:bg-caribbeangreen-200 hover:text-richblack-900"}`} onClick={() => onChangeHandler(user?._id, user?.status)}>
                                                    {user?.status === "Active" ? "Suspend" : "Activate"}
                                                </button>
                                                {/* button to delete */}
                                                {/* <button title="Delete user" className="p-2 rounded-lg bg-richblack-700 text-richblack-300 hover:bg-pink-200/10 hover:text-pink-200 transition-all duration-200 cursor-pointer">
                                                    <Trash2Icon size={16} />
                                                </button> */}

                                            </div>

                                        </Td>

                                    </Tr>

                                ))}

                            </Tbody>

                        </Table>

                    </div>

                ) : (

                    /* Empty State */
                    <div className="flex flex-col items-center justify-center py-16 gap-3">

                        <div className="p-4 rounded-full bg-richblack-700">
                            <SearchIcon size={28} className="text-richblack-300" />
                        </div>

                        <h3 className="text-lg font-semibold text-richblack-100">
                            No Users Found
                        </h3>

                        <p className="text-sm text-richblack-400 text-center max-w-sm">
                            No users match your current filter or search.
                            Try selecting another category or changing your search.
                        </p>

                    </div>

                )}

            </section>

        </div>
    );
};

export default ManageUsers;
