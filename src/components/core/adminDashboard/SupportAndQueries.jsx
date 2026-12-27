
import { RefreshCw, MessageSquareText, UserRound, Mail, Phone, CalendarDays, CheckCircle2, Clock3 } from "lucide-react";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { getAllQuery, updateQuery } from "../../../services/operations/profileAPI";
import toast from "react-hot-toast";

const SupportAndQueries = () => {
    const { token } = useSelector((state) => state.auth);
    const [loading, setLoading] = useState(false);
    const [queries, setQueries] = useState([]);

    const fetchSupportAndQueries = async () => {
        setLoading(true);
        try {
            const response = await getAllQuery(token);
            if (response?.length) {
                setQueries(response || []);
            }
            else {
                toast.error("No Query found");
            }
        } catch (error) {
            // console.log(error);
            toast.error("Failed to Fetch Support & Queries");
        } finally {
            setLoading(false);
        }
    };

    // Temporary dummy data
    const query = [
        {
            _id: 1,
            name: "Rishikesh Kumar",
            image: "https://res.cloudinary.com/dldkervqs/image/upload/v1797576193/Scholae_An_Edtech_Platform/yiadvq17859jyeyitfya.jpg",
            email: "[EMAIL_ADDRESS]",
            phone: "+01 0000000000",
            type: "Open",
            title: "I want to become an instructor",
            query: "Hi, I want to become an instructor. Please guide me through the process.",
            submittedOn: "2026-12-22T09:29:11+05:30",
        },
        {
            _id: 2,
            name: "Rishikesh Kumar",
            image: null,
            email: "[EMAIL_ADDRESS]",
            phone: "+01 0000000000",
            type: "Resolved",
            title: "Payment deducted but course not showing",
            query: "I purchased the MERN Bootcamp via UPI, money was deducted but the course is not showing in my Enrolled Courses.",
            submittedOn: "2026-12-22T09:29:11+05:30",
        },
    ];

    useEffect(() => {
        // setQueries(query);
        fetchSupportAndQueries()
        // eslint-disable-next-line
    }, []);

    const changeQueryType = async (id) => {
        setLoading(true);
        try {
            const response = await updateQuery({ queryId: id }, token);
            fetchSupportAndQueries();
            if (response) {
                toast.success("Query has been updated successfully");
            }
        } catch (error) {
            // console.log(error);
            toast.error("Failed to update query status");
        }
        setLoading(false);
    };

    return (
        <div className="w-full text-richblack-5 pb-8">
            {/* Header */}
            <section className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-2">
                    <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                        Support Queries
                    </h1>
                    <p className="text-sm sm:text-base text-richblack-400 max-w-xl">
                        Manage contact form submissions from learners and prospective instructors.
                    </p>
                </div>
                {/* button for refresh queries */}
                <button
                    type="button"
                    onClick={() => token && fetchSupportAndQueries()}
                    disabled={loading}
                    className="w-full sm:w-fit flex items-center justify-center gap-2 rounded-xl border border-richblack-600 bg-richblack-800 px-5 py-3 text-sm font-semibold text-richblack-25 transition-all duration-200 hover:border-caribbeangreen-200 hover:bg-richblack-700 hover:text-caribbeangreen-200 disabled:cursor-not-allowed disabled:opacity-50">
                    <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
                    {loading ? "Refreshing..." : "Refresh"}
                </button>
            </section>
            {/* Query Statistics */}
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                <div className="rounded-2xl border border-richblack-700 bg-richblack-800 p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-richblack-400">
                                Total Queries
                            </p>
                            <h2 className="mt-2 text-3xl font-semibold">
                                {queries.length}
                            </h2>
                        </div>
                        <div className="rounded-xl bg-blue-400/10 p-3 text-blue-200">
                            <MessageSquareText size={23} />
                        </div>
                    </div>
                </div>

                <div className="rounded-2xl border border-richblack-700 bg-richblack-800 p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-richblack-400">
                                Pending Queries
                            </p>
                            <h2 className="mt-2 text-3xl font-semibold text-yellow-50">
                                {queries.filter((item) => item.status === "Open").length}
                            </h2>
                        </div>
                        <div className="rounded-xl bg-yellow-200/10 p-3 text-yellow-50">
                            <Clock3 size={23} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Queries Section */}
            <section className="mt-8">
                <div className="mb-5 flex items-center justify-between gap-3">
                    <h2 className="text-lg sm:text-xl font-semibold">
                        All Queries
                    </h2>
                    <span className="rounded-full border border-richblack-600 bg-richblack-800 px-3 py-1 text-xs text-richblack-300">
                        {queries.length} Total
                    </span>
                </div>
                {loading ? (
                    <div className="min-h-[30vh] flex items-center justify-center">
                        <div className="spinner"></div>
                    </div>
                ) : queries.length > 0 ? (
                    <div className="flex flex-col gap-5">
                        {queries.map((item) => (
                            <div key={item._id} className="group rounded-2xl border border-richblack-700 bg-richblack-800 p-4 sm:p-5 lg:p-6 transition-all duration-300 hover:border-richblack-500 hover:shadow-lg hover:shadow-black/10">
                                {/* Card Header */}
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                    <div className="flex items-start gap-3 min-w-0">
                                        {
                                            item?.user?.image ? (
                                                <div>
                                                    <img src={item?.user?.image ?? `https://api.dicebear.com/11.x/initials/svg?seed=${item?.user?.firstName} ${item?.user?.lastName}`} alt=""
                                                        className="rounded-full aspect-square w -10 object-cover"
                                                    />
                                                </div>
                                            ) : (
                                                <img src={`https://api.dicebear.com/11.x/initials/svg?seed=${item?.user?.firstName} ${item?.user?.lastName}`} className="rounded-lg aspect-square w-10 object-cover" alt=""
                                                />
                                            )
                                        }
                                        <div className="min-w-0">
                                            <h3 className="text-base sm:text-lg font-semibold break-words">
                                                {item?.user?.firstName + " " + item?.user?.lastName}
                                            </h3>
                                            <p className="mt-1 text-xs sm:text-sm text-richblack-400">
                                                Customer Support Request
                                            </p>
                                        </div>
                                        {/* account type badge */}
                                        <div className={`rounded-lg px-2 py-1 text-xs font-semibold ${item?.user?.accountType === "Student" ? "bg-yellow-200/10 text-yellow-50 border border-yellow-200/20" : item?.user?.accountType === "Instructor" ? "bg-blue-200/10 text-blue-50 border border-blue-200/20" : "bg-richblack-700 p-2 text-richblack-200"}`}>{item?.user?.accountType}</div>

                                        {/* query id */}
                                        <p className="mt-1 text-xs sm:text-sm text-richblack-400">
                                            #{(item._id).toString().slice(16)}
                                        </p>
                                    </div>
                                    {/* Status Badge */}
                                    <div className={`w-fit flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${item.status === "Open" ? "bg-yellow-200/10 text-yellow-50 border border-yellow-200/20" : "bg-caribbeangreen-200/10 text-caribbeangreen-50 border border-caribbeangreen-200/20"}`}>
                                        {
                                            item.status === "Open" ? (
                                                <Clock3 size={13} />
                                            ) : (
                                                <CheckCircle2 size={13} />
                                            )
                                        }
                                        {item.status}
                                    </div>

                                </div>
                                {/* Contact Details */}
                                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div className="flex items-center gap-3 rounded-xl bg-richblack-700/50 p-3 min-w-0">
                                        <Mail size={16} className="shrink-0 text-richblack-300" />
                                        <p className="text-xs sm:text-sm text-richblack-200 break-all">
                                            {item?.user?.email}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-3 rounded-xl bg-richblack-700/50 p-3">
                                        <Phone size={16} className="shrink-0 text-richblack-300" />
                                        <p className="text-xs sm:text-sm text-richblack-200 break-words">
                                            {item?.user?.additionalDetails?.phone ?? "Not provided"}
                                        </p>
                                    </div>
                                </div>

                                {/* Query Content */}
                                <div className="mt-5 border-t border-richblack-700 pt-5">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-richblack-400">
                                        Subject
                                    </p>
                                    <h4 className="mt-2 text-sm sm:text-base font-semibold text-richblack-25 break-words">
                                        {item.title}
                                    </h4>
                                    <p className="mt-3 text-sm leading-7 text-richblack-200 whitespace-pre-wrap break-words">
                                        {item.query}
                                    </p>
                                </div>

                                {/* Card Footer */}
                                <div className="mt-5 flex flex-col gap-4 border-t border-richblack-700 pt-4 sm:flex-row sm:items-center sm:justify-between">
                                    <div className="flex items-center gap-2 text-xs sm:text-sm text-richblack-400">
                                        <CalendarDays size={15} />
                                        <span>
                                            {new Date(item.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })} {" • "} {new Date(item.createdAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
                                        </span>
                                    </div>

                                    <button type="button" onClick={() => changeQueryType(item._id)} className={`w-full sm:w-fit flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-95 ${item.status === "Open" ? "bg-yellow-50 text-richblack-900 hover:bg-yellow-100" : "bg-richblack-700 text-richblack-50 hover:bg-richblack-600"} cursor-pointer`}>
                                        {item.status === "Open" ? (
                                            <>
                                                <CheckCircle2 size={16} />
                                                Mark as Resolved
                                            </>
                                        ) : (
                                            <>
                                                <RefreshCw size={15} />
                                                Reopen Query
                                            </>
                                        )}
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                ) : (

                    /* Empty State */
                    <div className="min-h-[35vh] rounded-2xl border border-richblack-700 bg-richblack-800 flex flex-col items-center justify-center px-5 py-12 text-center">

                        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-richblack-600 bg-richblack-700 text-richblack-300">
                            <MessageSquareText size={30} />
                        </div>

                        <h2 className="text-xl font-semibold text-richblack-5">
                            No Queries Found
                        </h2>

                        <p className="mt-2 max-w-sm text-sm leading-6 text-richblack-400">
                            There are no support queries available right now.
                            New submissions will appear here once learners
                            contact you.
                        </p>

                    </div>

                )}

            </section>

        </div>
    );
};

export default SupportAndQueries;
