import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getAllQuery } from '../services/operations/profileAPI';
import { ArrowRight, Calendar, Check, CheckCircle2, Clock, Edit, MessageSquareText, Plus, PlusIcon, RefreshCw, Ticket } from "lucide-react";
import RaisedTicketForm from "../components/core/dashboard/RaisedTicketForm";

const RaisedYourTicket = () => {

    const { token } = useSelector((state) => state.auth);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const [openQuery, setOpenQuery] = useState(false);
    const [editQuery, setEditQuery] = useState(false);
    const [queryDetails, setQueryDetails] = useState([]);
    const [queryId, setQueryId] = useState(null);

    // const [queryDetails, setQueryDetails] = useState([
    //     {
    //         _id: "TKT-1001",
    //         title: "Payment deducted but course not showing",
    //         query: "I purchased the MERN Stack Bootcamp through UPI. The amount was deducted from my bank account, but the course is not appearing in my enrolled courses. Please look into this issue.",
    //         type: "Open",
    //         submittedOn: "2026-12-22T09:29:11+05:30",
    //     },
    //     {
    //         _id: "TKT-1002",
    //         title: "Unable to download course certificate",
    //         query: "I have successfully completed the JavaScript course, but I am unable to download my completion certificate. The download button is not responding.",
    //         type: "Resolved",
    //         submittedOn: "2026-12-21T14:15:00+05:30",
    //     },
    //     {
    //         _id: "TKT-1003",
    //         title: "Videos are not playing",
    //         query: "The videos in the React JS module are continuously buffering even though my internet connection is stable. I have tried refreshing the page, but the issue persists.",
    //         type: "Open",
    //         submittedOn: "2026-12-21T11:45:00+05:30",
    //     },
    //     {
    //         _id: "TKT-1004",
    //         title: "Request to become an instructor",
    //         query: "Hello team, I have around 3 years of experience in web development and would like to publish my courses on Scholae. Please guide me through the instructor registration process.",
    //         type: "Resolved",
    //         submittedOn: "2026-12-20T16:30:00+05:30",
    //     },
    //     {
    //         _id: "TKT-1005",
    //         title: "Unable to reset account password",
    //         query: "I forgot my account password and tried using the forgot password option multiple times, but I am not receiving the password reset email.",
    //         type: "Open",
    //         submittedOn: "2026-12-20T10:20:00+05:30",
    //     },
    //     {
    //         _id: "TKT-1006",
    //         title: "Wrong course purchased accidentally",
    //         query: "I accidentally purchased the wrong course. I intended to purchase the Complete Python Bootcamp but purchased the Java Programming course instead. Please guide me regarding the available options.",
    //         type: "Resolved",
    //         submittedOn: "2026-12-19T13:10:00+05:30",
    //     },
    //     {
    //         _id: "TKT-1007",
    //         title: "Course progress not updating",
    //         query: "I have completed several lessons in the backend development course, but my course progress is still showing 35%. Even after completing the videos, the progress does not update.",
    //         type: "Open",
    //         submittedOn: "2026-12-18T17:40:00+05:30",
    //     },
    //     {
    //         _id: "TKT-1008",
    //         title: "Unable to access purchased course",
    //         query: "I purchased the Data Structures and Algorithms course yesterday. The payment was successful, but I am getting an access denied message whenever I try to open the course.",
    //         type: "Resolved",
    //         submittedOn: "2026-12-17T12:25:00+05:30",
    //     },
    //     {
    //         _id: "TKT-1009",
    //         title: "Request for course content update",
    //         query: "Some sections of the Node.js course appear to contain outdated information. It would be helpful if the course content could be updated with the latest concepts and practices.",
    //         type: "Open",
    //         submittedOn: "2026-12-16T15:50:00+05:30",
    //     },
    //     {
    //         _id: "TKT-1010",
    //         title: "Profile information not updating",
    //         query: "I updated my profile name and profile picture, but the changes are not reflecting on my dashboard. I have tried logging out and logging back in, but the problem remains.",
    //         type: "Resolved",
    //         submittedOn: "2026-12-15T09:15:00+05:30",
    //     },
    // ]);


    const fetchAllQueries = async () => {
        setLoading(true);
        try {
            const response = await getAllQuery(token);
            // console.log("fetch all query API response is ", response);
            if (response) {
                setQueryDetails(response);
            }
        } catch (error) {
            // console.log(error);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchAllQueries();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        openQuery ? (<RaisedTicketForm setOpenQuery={setOpenQuery} editQuery={editQuery} queryId={queryId} />) : (
            <div className="text-richblack-5 flex flex-col gap-5">
                {/* top section */}
                <section className="flex flex-col gap-y-5">
                    {/* top part */}
                    <div className="flex flex-col gap-5 md:flex-row lg:flex-row items-center justify-between">
                        {/* right part */}
                        <div className="flex flex-col gap-1">
                            <h1 className="text-3xl font-bold">My Support Ticket</h1>
                            <p className="text-sm text-richblack-400">Manage and track your support requests.</p>
                        </div>
                        {/* left part for create query */}
                        <div className="flex flex-col md:flex-row lg:flex-row gap-5">
                            {/* Refresh button */}
                            <button onClick={fetchAllQueries} className="flex items-center justify-center gap-x-3 bg-richblack-800 px-3 py-2 rounded-lg text-richblack-400 cursor-pointer border border-richblack-600 hover:border-caribbeangreen-200 hover:text-caribbeangreen-200 transition-all duration-200 text-sm"><RefreshCw size={15} /> Refresh</button>
                            {/* create query button */}
                            <button onClick={() => setOpenQuery(true)} className="flex items-center justify-center gap-x-3 px-3 py-2 bg-yellow-50 text-richblack-900 rounded-lg hover:bg-yellow-100 transition-all duration-200 cursor-pointer text-sm"><PlusIcon size={15} /></button>
                        </div>
                    </div>
                    {/* bottom part */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {/* left part */}
                        <div className="flex flex-col gap-2 px-5 py-2 rounded-xl bg-richblack-800">
                            <p className="text-xs text-richblack-400">Total</p>
                            <p className="text-2xl">{queryDetails.length}</p>
                            <p className="text-richblue-100"><Ticket size={15} /> </p>
                        </div>

                        {/* middle part */}
                        <div className="flex flex-col gap-2 px-5 py-2 rounded-xl bg-richblack-800">
                            <p className="text-xs text-richblack-400">Open</p>
                            <p className="text-2xl text-yellow-25">{queryDetails.filter((query) => query.status === "Open").length}</p>
                            <p className="text-yellow-50"><Clock size={15} /></p>
                        </div>

                        {/* right part */}
                        <div className="flex flex-col gap-2 px-5 py-2 rounded-xl bg-richblack-800">
                            <p className="text-xs text-richblack-400">Resolved</p>
                            <p className="text-2xl text-caribbeangreen-100">{queryDetails.filter((query) => query.status === "Resolved").length}</p>
                            <p className="text-caribbeangreen-100"><CheckCircle2 size={15} /></p>
                        </div>
                    </div>
                </section>
                {/* List of all the queries */}
                <section>
                    {/* if queryDetails has more than 0 query */}
                    {
                        queryDetails?.length > 0 ? (
                            <div className="flex flex-col gap-5">
                                <h2 className="text-lg"> Your Tickets</h2>
                                {
                                    queryDetails.map((query) => (
                                        <div key={query._id} className="bg-richblack-800 p-5 rounded-xl border border-richblack-700 hover:border-yellow-50 transition-all duration-200">
                                            {/* top part */}
                                            <div className="flex items-start justify-between flex-1 gap-3 px-3 py-2 pb-4 border-b border-richblack-600">
                                                {/* left part */}
                                                <div className="flex flex-col gap-2">
                                                    <p className="text-sm font-semibold text-richblack-400">#{(query._id).toString().slice(16)}</p>
                                                    <p className="text-lg font-semibold">{query.title}</p>
                                                    <p className="text-base text-richblack-400">{query.query}</p>
                                                </div>
                                                {/* right part */}
                                                <div className="flex items-center justify-center gap-5">
                                                    {/* edit query until query status is open */}
                                                    {
                                                        query.status === "Open" && (
                                                            <button onClick={() => { setOpenQuery(true); setEditQuery(true); setQueryId(query._id) }} className="flex items-center justify-center gap-x-3 bg-richblack-800 px-3 py-2 rounded-lg text-richblack-400 cursor-pointer border border-richblack-600 hover:border-caribbeangreen-200 hover:text-caribbeangreen-200 transition-all duration-200 text-sm"><Edit size={15} /> Edit</button>
                                                        )
                                                    }
                                                    <p className={`px-3 py-2 rounded-full text-sm ${query.status === "Open" ? "text-yellow-50 bg-yellow-200/20" : "text-caribbeangreen-100 bg-caribbeangreen-200/20"}`}>{query.status}</p>
                                                </div>
                                            </div>
                                            {/* bottom part */}
                                            <div className="flex items-center justify-between px-3 py-1 mt-2">
                                                <div className="flex items-center gap-2 text-sm"><Calendar size={15} className={`${query.status === "Open" ? "text-yellow-50" : "text-caribbeangreen-100"}`} /> {new Date(query.createdAt).toLocaleString()}</div>
                                                {
                                                    query.status === "Open" ? (<p className="flex items-center justify-center gap-2 text-sm text-yellow-50">Awaiting resolution <ArrowRight size={15} /></p>) : (<p className="flex items-center justify-center gap-2 text-sm text-caribbeangreen-100">Issue Resolved <Check size={15} /></p>)
                                                }
                                            </div>
                                        </div>
                                    ))
                                }
                            </div>
                        ) : (
                            <div className="min-h-[45vh] flex flex-col items-center justify-center rounded-2xl border border-richblack-700 bg-richblack-800 px-5 py-12 text-center">
                                {/* Icon */}
                                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-richblack-600 bg-richblack-700 text-yellow-50"><MessageSquareText size={36} strokeWidth={1.5} /></div>
                                {/* Heading */}
                                <h2 className="text-xl sm:text-2xl font-semibold text-richblack-5">No Tickets Yet!</h2>
                                <p className="mt-2 max-w-md text-sm leading-6 text-richblack-400">Looks like you haven't raised any support tickets yet. Whenever you need help, our support team is here for you.</p>
                                {/* Help options */}
                                <div className="mt-6 flex flex-col gap-3 text-left rounded-xl border border-richblack-700 bg-richblack-900/50 p-4 w-full max-w-md">
                                    {
                                        ["Get help with course-related issues", "Report payment or enrollment problems", "Get assistance from our support team"].map((item, index) => (
                                            <div key={index} className="flex items-center gap-3 text-sm text-richblack-200">
                                                <CheckCircle2 size={17} className="shrink-0 text-caribbeangreen-200" />
                                                {item}
                                            </div>
                                        ))
                                    }

                                </div>
                                {/* CTA */}
                                <button type="button" onClick={() => setOpenQuery(true)} className="mt-7 flex items-center justify-center gap-2 rounded-xl bg-yellow-50 px-6 py-3 text-sm font-semibold text-richblack-900 transition-all duration-200 hover:bg-yellow-100 active:scale-95 cursor-pointer"><Plus size={18} /> Raise Your First Ticket</button>

                                <p className="mt-4 text-xs text-richblack-500">
                                    We're here to help you!
                                </p>

                            </div>
                        )
                    }
                </section>
            </div>
        )
    )
}

export default RaisedYourTicket