import { Download, IndianRupee, Search, ArrowUpRight, Wallet, TrendingUp, Clock3, CheckCircle2, XCircle, CreditCard, Filter, ReceiptText, GraduationCap, RefreshCw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAdminDashboardData } from "../../../services/operations/profileAPI";
import { COMMISSION_RATE } from "../../../data/adminData";



const Payments = () => {
    const dispatch = useDispatch();
    const { token } = useSelector((state) => state.auth);
    const { adminData, paymentDetails = [], filter, loading } = useSelector((state) => state.admin);
    const activeCommissionRate = Number(adminData?.commissionPercent ?? COMMISSION_RATE);

    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    useEffect(() => {
        if (!token) return;
        getAdminDashboardData(token, filter, dispatch);
        // Fetch latest transactions whenever admin opens Payments & Revenue
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [token]);

    // Ensure paymentDetails is always an array
    const payments = useMemo(
        () => (Array.isArray(paymentDetails) ? paymentDetails : []),
        [paymentDetails],
    );

    // Format INR amount (Razorpay stores amounts in paise)
    const formatAmount = (amount = 0) => {
        return (Number(amount || 0) / 100).toLocaleString("en-IN", {
            maximumFractionDigits: 2,
        });
    };

    // Format date safely
    const formatDate = (date) => {
        if (!date) return "N/A";

        const formattedDate = new Date(date);

        if (Number.isNaN(formattedDate.getTime())) return "N/A";

        return formattedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    // Payment status
    const isSuccessful = (status) => {
        return status?.toLowerCase() === "captured";
    };

    // Dashboard calculations
    const dashboardStats = useMemo(() => {
        const successfulPayments = payments.filter((payment) =>
            isSuccessful(payment.status),
        );

        const grossRevenue = successfulPayments.reduce(
            (total, payment) => total + Number(payment.amount || 0),
            0,
        );

        const platformCommission = grossRevenue * (activeCommissionRate / 100);

        const instructorEarnings = grossRevenue - platformCommission;

        const pendingPayments = payments.filter(
            (payment) => payment.status?.toLowerCase() === "created",
        ).length;

        return { grossRevenue, platformCommission, instructorEarnings, totalTransactions: payments.length, successfulTransactions: successfulPayments.length, pendingPayments, failedPayments: payments.filter( (payment) => payment.status?.toLowerCase() === "failed").length};
    }, [payments, activeCommissionRate]);

    // Search and filter
    const filteredPayments = useMemo(() => {
        return payments.filter((payment) => {
            const studentName = `${payment.user?.firstName || ""} ${payment.user?.lastName || ""
                }`;

            const courseNames = (payment.courses || [])
                .map((course) => course.courseName || "")
                .join(" ");

            const searchableText = `
                ${payment.orderId || ""}
                ${payment.paymentId || ""}
                ${studentName}
                ${courseNames}
            `.toLowerCase();

            const matchesSearch = searchableText.includes(searchQuery.toLowerCase());

            const matchesStatus =
                statusFilter === "All" ||
                payment.status?.toLowerCase() === statusFilter.toLowerCase();

            return matchesSearch && matchesStatus;
        });
    }, [payments, searchQuery, statusFilter]);

    // Export transactions to CSV
    const exportCSV = () => {
        if (!filteredPayments.length) return;

        const headers = [
            "Order ID",
            "Payment ID",
            "Student Name",
            "Student Email",
            "Courses",
            "Amount (INR)",
            "Status",
            "Date",
        ];

        const rows = filteredPayments.map((payment) => [
            payment.orderId || "",
            payment.paymentId || "",
            `${payment.user?.firstName || ""} ${payment.user?.lastName || ""}`,
            payment.user?.email || "",
            (payment.courses || []).map((course) => course.courseName).join(" | "),
            (Number(payment.amount || 0) / 100).toFixed(2),
            payment.status || "",
            formatDate(payment.createdAt),
        ]);

        const csvContent = [headers, ...rows]
            .map((row) =>
                row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
            )
            .join("\n");

        const blob = new Blob([csvContent], {
            type: "text/csv;charset=utf-8;",
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "Scholae_Payment_Report.csv";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);
    };

    // Status badge
    const getStatusStyle = (status) => {
        switch (status?.toLowerCase()) {
            case "captured":
                return "bg-caribbeangreen-200/10 text-caribbeangreen-200 border-caribbeangreen-200/20";

            case "created":
                return "bg-yellow-100/10 text-yellow-100 border-yellow-100/20";

            case "failed":
                return "bg-pink-200/10 text-pink-200 border-pink-200/20";

            default:
                return "bg-richblack-700 text-richblack-200 border-richblack-600";
        }
    };

    const getStatusIcon = (status) => {
        switch (status?.toLowerCase()) {
            case "captured":
                return <CheckCircle2 size={14} />;

            case "created":
                return <Clock3 size={14} />;

            case "failed":
                return <XCircle size={14} />;

            default:
                return <CreditCard size={14} />;
        }
    };

    if (loading && payments.length === 0) {
        return (
            <div className="flex min-h-[calc(100vh-10rem)] w-full items-center justify-center">
                <div className="h-16 w-16 animate-spin rounded-full border-4 border-richblack-500 border-t-yellow-50"></div>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-8 text-richblack-5">
            {/* HEADER */}
            <section className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-sm font-medium text-caribbeangreen-200">
                        <Wallet size={17} />
                        <span>FINANCIAL OVERVIEW</span>
                    </div>

                    <h1 className="text-3xl font-bold tracking-tight">
                        Payments & Revenue
                    </h1>

                    <p className="text-sm text-richblack-300">
                        Manage transactions, monitor revenue and track platform earnings.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <button type="button" onClick={() => token && getAdminDashboardData(token, filter, dispatch)} disabled={loading} className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-richblack-600 bg-richblack-800 px-4 py-3 text-sm font-semibold text-richblack-25 transition-all hover:border-caribbeangreen-200 hover:text-caribbeangreen-200 disabled:cursor-not-allowed disabled:opacity-40"><RefreshCw size={16} className={loading ? "animate-spin" : ""} /> Refresh</button>

                    <button
                        type="button"
                        onClick={exportCSV}
                        disabled={!filteredPayments.length}
                        className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-richblack-600 bg-richblack-800 px-5 py-3 text-sm font-semibold text-richblack-25 transition-all hover:border-yellow-100 hover:text-yellow-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        <Download size={18} />
                        Export CSV
                    </button>
                </div>
            </section>

            {/* REVENUE CARDS */}
            <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {/* Gross Revenue */}
                <div className="group rounded-2xl border border-richblack-600 bg-richblack-800 p-6 transition-all hover:border-caribbeangreen-200/40">
                    <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-caribbeangreen-200/10 text-caribbeangreen-200">
                            <Wallet size={23} />
                        </div>

                        <span className="rounded-full bg-caribbeangreen-200/10 px-3 py-1 text-xs font-semibold text-caribbeangreen-200">
                            Gross
                        </span>
                    </div>

                    <p className="mt-5 text-sm text-richblack-300">
                        Gross Volume (Razorpay)
                    </p>

                    <h2 className="mt-2 flex items-center gap-1 text-3xl font-bold">
                        <IndianRupee size={25} />
                        {formatAmount(dashboardStats.grossRevenue)}
                    </h2>

                    <div className="mt-4 flex items-center gap-2 text-xs text-caribbeangreen-200">
                        <CheckCircle2 size={15} />
                        {dashboardStats.successfulTransactions} successful transactions
                    </div>
                </div>

                {/* Platform Commission */}
                <div className="group rounded-2xl border border-richblack-600 bg-richblack-800 p-6 transition-all hover:border-yellow-100/40">
                    <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100/10 text-yellow-100">
                            <TrendingUp size={23} />
                        </div>

                        <span className="rounded-full bg-yellow-100/10 px-3 py-1 text-xs font-semibold text-yellow-100">
                            {activeCommissionRate}% Commission
                        </span>
                    </div>

                    <p className="mt-5 text-sm text-richblack-300">Platform Commission</p>

                    <h2 className="mt-2 flex items-center gap-1 text-3xl font-bold text-yellow-100">
                        <IndianRupee size={25} />
                        {formatAmount(dashboardStats.platformCommission)}
                    </h2>

                    <div className="mt-4 flex items-center gap-2 text-xs text-yellow-100">
                        <ArrowUpRight size={15} />
                        Scholae platform earnings estimate
                    </div>
                </div>

                {/* Instructor Earnings */}
                <div className="group rounded-2xl border border-richblack-600 bg-richblack-800 p-6 transition-all hover:border-blue-200/40">
                    <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-200/10 text-blue-200">
                            <GraduationCap size={23} />
                        </div>

                        <span className="rounded-full bg-blue-200/10 px-3 py-1 text-xs font-semibold text-blue-200">
                            Estimated
                        </span>
                    </div>

                    <p className="mt-5 text-sm text-richblack-300">Instructor Earnings</p>

                    <h2 className="mt-2 flex items-center gap-1 text-3xl font-bold">
                        <IndianRupee size={25} />
                        {formatAmount(dashboardStats.instructorEarnings)}
                    </h2>

                    <div className="mt-4 flex items-center gap-2 text-xs text-blue-200">
                        <Wallet size={15} />
                        Remaining {100 - activeCommissionRate}% of gross revenue
                    </div>
                </div>
            </section>

            {/* TRANSACTION SUMMARY */}
            <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <div className="rounded-xl border border-richblack-600 bg-richblack-800 p-4">
                    <p className="text-xs text-richblack-400">Total Transactions</p>
                    <h3 className="mt-2 text-2xl font-bold">
                        {dashboardStats.totalTransactions}
                    </h3>
                </div>

                <div className="rounded-xl border border-richblack-600 bg-richblack-800 p-4">
                    <p className="text-xs text-richblack-400">Successful</p>
                    <h3 className="mt-2 text-2xl font-bold text-caribbeangreen-200">
                        {dashboardStats.successfulTransactions}
                    </h3>
                </div>

                <div className="rounded-xl border border-richblack-600 bg-richblack-800 p-4">
                    <p className="text-xs text-richblack-400">Pending</p>
                    <h3 className="mt-2 text-2xl font-bold text-yellow-100">
                        {dashboardStats.pendingPayments}
                    </h3>
                </div>

                <div className="rounded-xl border border-richblack-600 bg-richblack-800 p-4">
                    <p className="text-xs text-richblack-400">Failed</p>
                    <h3 className="mt-2 text-2xl font-bold text-pink-200">
                        {dashboardStats.failedPayments}
                    </h3>
                </div>
            </section>

            {/* TRANSACTION TABLE */}
            <section className="overflow-hidden rounded-2xl border border-richblack-600 bg-richblack-800">
                {/* Table Header */}
                <div className="flex flex-col gap-5 border-b border-richblack-700 p-5 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <div className="flex items-center gap-2">
                            <ReceiptText size={21} className="text-yellow-100" />
                            <h2 className="text-lg font-bold">Recent Transactions</h2>
                        </div>

                        <p className="mt-1 text-xs text-richblack-400">
                            View and manage all Razorpay payment records.
                        </p>
                    </div>

                    {/* Search and Filter */}
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <div className="flex items-center gap-2 rounded-lg border border-richblack-600 bg-richblack-900 px-3 py-2">
                            <Search size={17} className="text-richblack-400" />

                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search transactions..."
                                className="w-full bg-transparent text-sm text-richblack-5 outline-none placeholder:text-richblack-500 sm:w-52"
                            />
                        </div>

                        <div className="flex items-center gap-2 rounded-lg border border-richblack-600 bg-richblack-900 px-3 py-2">
                            <Filter size={16} className="text-richblack-400" />

                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="bg-transparent text-sm text-richblack-5 outline-none"
                            >
                                <option value="All" className="bg-richblack-800">
                                    All Status
                                </option>
                                <option value="captured" className="bg-richblack-800">
                                    Captured
                                </option>
                                <option value="created" className="bg-richblack-800">
                                    Pending
                                </option>
                                <option value="failed" className="bg-richblack-800">
                                    Failed
                                </option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Table */}
                {filteredPayments.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[850px] text-left">
                            <thead className="border-b border-richblack-700 bg-richblack-900/70">
                                <tr>
                                    {[
                                        "ORDER DETAILS",
                                        "STUDENT",
                                        "COURSE",
                                        "AMOUNT",
                                        "DATE",
                                        "STATUS",
                                    ].map((heading) => (
                                        <th
                                            key={heading}
                                            className="px-5 py-4 text-xs font-semibold tracking-wider text-richblack-300"
                                        >
                                            {heading}
                                        </th>
                                    ))}
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-richblack-700">
                                {filteredPayments.map((payment) => (
                                    <tr
                                        key={payment._id || payment.orderId}
                                        className="transition-colors hover:bg-richblack-700/30"
                                    >
                                        {/* Order Details */}
                                        <td className="px-5 py-5">
                                            <p className="text-sm font-semibold text-richblack-25">
                                                {payment.orderId || "N/A"}
                                            </p>

                                            <p className="mt-1 text-xs text-richblack-400">
                                                Payment: {payment.paymentId || "N/A"}
                                            </p>
                                        </td>

                                        {/* Student */}
                                        <td className="px-5 py-5">
                                            <p className="text-sm font-semibold text-richblack-25">
                                                {payment.user?.firstName || "Unknown"}{" "}
                                                {payment.user?.lastName || ""}
                                            </p>

                                            <p className="mt-1 text-xs text-richblack-400">
                                                {payment.user?.email || "No email"}
                                            </p>
                                        </td>

                                        {/* Course */}
                                        <td className="px-5 py-5">
                                            <div className="flex max-w-[200px] flex-col gap-1">
                                                {(payment.courses || []).map((course) => (
                                                    <span
                                                        key={course._id || course.courseName}
                                                        className="text-sm text-richblack-100"
                                                    >
                                                        {course.courseName || "Unknown Course"}
                                                    </span>
                                                ))}

                                                {!payment.courses?.length && (
                                                    <span className="text-sm text-richblack-400">
                                                        No course information
                                                    </span>
                                                )}
                                            </div>
                                        </td>

                                        {/* Amount */}
                                        <td className="px-5 py-5">
                                            <p className="flex items-center text-sm font-bold text-richblack-5">
                                                <IndianRupee size={15} />
                                                {formatAmount(payment.amount)}
                                            </p>
                                        </td>

                                        {/* Date */}
                                        <td className="px-5 py-5">
                                            <p className="text-sm text-richblack-200">
                                                {formatDate(payment.createdAt)}
                                            </p>
                                        </td>

                                        {/* Status */}
                                        <td className="px-5 py-5">
                                            <span
                                                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold capitalize ${getStatusStyle(
                                                    payment.status,
                                                )}`}
                                            >
                                                {getStatusIcon(payment.status)}
                                                {payment.status || "Unknown"}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="flex min-h-[280px] flex-col items-center justify-center gap-3 px-4 text-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-richblack-700 text-richblack-400">
                            <ReceiptText size={30} />
                        </div>

                        <h3 className="text-lg font-semibold text-richblack-100">
                            No Transactions Found
                        </h3>

                        <p className="max-w-sm text-sm text-richblack-400">
                            {searchQuery || statusFilter !== "All"
                                ? "Try changing your search or status filter."
                                : "Your payment transactions will appear here once students purchase courses."}
                        </p>
                    </div>
                )}

                {/* Footer */}
                <div className="flex flex-col gap-2 border-t border-richblack-700 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-richblack-400">
                        Showing{" "}
                        <span className="font-semibold text-richblack-100">
                            {filteredPayments.length}
                        </span>{" "}
                        of{" "}
                        <span className="font-semibold text-richblack-100">
                            {payments.length}
                        </span>{" "}
                        transactions
                    </p>

                    <p className="text-xs text-richblack-500">
                        Powered by Razorpay • Scholae Payments
                    </p>
                </div>
            </section>
        </div>
    );
};

export default Payments;
