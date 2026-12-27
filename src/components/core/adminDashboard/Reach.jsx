import { useEffect, useState } from "react";
import { getAllContactMessages, deleteContactMessage } from "../../../services/operations/contactAPI";
import { useDispatch, useSelector } from "react-redux";
import { CircleCheck, Clock, Loader, PackageOpen, Phone, RefreshCw, Search, SearchIcon, Trash2 } from "lucide-react";
import { contactUsFilterData } from "../../../data/adminData";
import { Table, Tbody, Td, Th, Thead, Tr } from "react-super-responsive-table";
import MessageModal from "./MessageModal";


const Reach = () => {

    const [contactMessage, setContactMessage] = useState([]);
    const dispatch = useDispatch();
    const { token } = useSelector((state) => state.auth);
    const [activeFilter, setActiveFilter] = useState(contactUsFilterData[0].name);
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMessage, setViewMessage] = useState(false);
    const [modalData, setModalData] = useState(null);

    const fetchAllContactMessage = async () => {
        try {
            const response = await getAllContactMessages(token, dispatch);
            // console.log("get all contact message response is ", response);
            if (response) {
                setContactMessage(response);
            }
        } catch (error) {
            // console.log(error);
        }
    }

    const filterOnChangeHandler = (e) => {
        const value = e.target.value;
        if (value === "Newest First") {
            const newestFirst = contactMessage?.data?.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            // // console.log("Newest are ", newestFirst);
            setContactMessage({ ...contactMessage, newestFirst });
        }
        else {
            const oldestFirst = contactMessage?.data?.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
            // // console.log("Oldest are ", oldestFirst);
            setContactMessage({ ...contactMessage, oldestFirst });
        }
    }

    const deleteHandle = async (id) => {
        try {
            await deleteContactMessage({ contactMessageId: id }, token);
            fetchAllContactMessage();
        } catch (error) {
            // console.log(error);
        }
    }

    useEffect(() => {
        fetchAllContactMessage();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        viewMessage ? (
            <MessageModal modalData={modalData} setViewMessage={setViewMessage} />
        ) : (
            <div className="flex flex-col gap-5">
                {/* top section */}
                <section className="flex items-center justify-between">
                    <div>
                        <h1 className="text-richblack-5 text-3xl font-semibold">Reach — Contact Inquiries</h1>
                        <p className="text-richblack-400 font-inter font-normal text-base">Review Contact Us submissions from MongoDB and track resolution progress.</p>
                    </div>
                    <button onClick={fetchAllContactMessage} className="flex items-center justify-center gap-2 px-3 py-2 bg-richblack-700 text-richblack-100 rounded-lg border border-richblack-600 hover:text-caribbeangreen-200 hover:border-caribbeangreen-200 transition-colors duration-200 cursor-pointer"><RefreshCw size={20} /> Refresh</button>
                </section>

                {/* stats section */}
                <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5">
                    {/* total inquiries */}
                    <div className="flex justify-between items-center p-5 rounded-lg bg-richblack-800 border border-richblack-700 hover:border-richblack-600">
                        <div className="flex flex-col gap-3">
                            <p className="text-richblack-400 uppercase text-sm">Total Inquiries</p>
                            <p className="text-richblack-5 font-semibold text-2xl">{contactMessage?.data?.length}</p>
                        </div>
                        <p className="text-richblack-5 p-3 bg-richblack-700 rounded-lg"><PackageOpen size={25} /></p>
                    </div>

                    {/* pending */}
                    <div className="flex justify-between items-center p-5 rounded-lg bg-richblack-800 border border-richblack-700 hover:border-yellow-400">
                        <div className="flex flex-col gap-3">
                            <p className="text-richblack-400 uppercase text-sm">Pending</p>
                            <p className="text-yellow-50 font-semibold text-2xl">{contactMessage?.pendingContactMessage?.length}</p>
                        </div>
                        <p className="text-yellow-50 p-3 bg-yellow-200/20 rounded-lg"><Clock size={25} /></p>
                    </div>

                    {/* in progress */}
                    <div className="flex justify-between items-center p-5 rounded-lg bg-richblack-800 border border-richblack-700 hover:border-blue-400">
                        <div className="flex flex-col gap-3">
                            <p className="text-richblack-400 uppercase text-sm">In Progress</p>
                            <p className="text-blue-100 font-semibold text-2xl">{contactMessage?.inProgressContactMessage?.length}</p>
                        </div>
                        <p className="text-blue-100 p-3 bg-blue-200/20 rounded-lg"><Loader size={25} /></p>
                    </div>

                    {/* resolved */}
                    <div className="flex justify-between items-center p-5 rounded-lg bg-richblack-800 border border-richblack-700 hover:border-caribbeangreen-400">
                        <div className="flex flex-col gap-3">
                            <p className="text-richblack-400 uppercase text-sm">Resolved</p>
                            <p className="text-caribbeangreen-100 font-semibold text-2xl">{contactMessage?.completedContactMessage?.length}</p>
                        </div>
                        <p className="text-caribbeangreen-100 p-3 bg-caribbeangreen-200/20 rounded-lg"><CircleCheck size={25} /></p>
                    </div>
                </section>

                {/* filter section */}
                <section className="flex flex-col gap-5 p-5 rounded-lg bg-richblack-800 border border-richblack-700">
                    {/* top section */}
                    <div className="flex items-center justify-between gap-5 border-b border-richblack-700 pb-5">
                        <div className="relative flex flex-1 items-center max-w-md">
                            <Search className="w-4 h-4 text-richblack-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" size={20} />
                            <input type="text" name="search" placeholder="Search by name, email, phone or message" className="w-full bg-richblack-900 border border-richblack-700 rounded-lg pl-10 pr-4 py-2 text-sm text-richblack-5 placeholder-richblack-400 focus:outline-none focus:border-yellow-50 transition-colors" />
                        </div>

                        {/* sort by */}
                        <div className="flex gap-2 items-center">
                            <label htmlFor="sortBy" className="text-richblack-400">Sort By:</label>
                            <select name="sortBy" id="sortBy" className="max-w-md bg-richblack-900 border border-richblack-700 rounded-lg px-4 py-2 text-sm text-richblack-5 placeholder-richblack-400 focus:outline-none focus:border-yellow-50 transition-colors" onChange={(e) => filterOnChangeHandler(e)}>
                                <option disabled>Select</option>
                                <option value="Newest First">Newest First</option>
                                <option value="Oldest First">Oldest First</option>
                            </select>
                        </div>
                    </div>

                    {/* bottom section */}
                    <div className="flex items-center gap-3">
                        {/* buttons */}
                        {
                            contactUsFilterData.map((data) => (
                                <button key={data.id} onClick={() => setActiveFilter(data.name)} className={`px-2 py-1 rounded-md text-sm ${data.name === activeFilter ? 'bg-yellow-100 text-richblack-900' : 'bg-richblack-700 text-richblack-200 hover:text-richblack-5'} transition-colors duration-200 cursor-pointer`}>{data.name}</button>
                            ))
                        }
                    </div>
                </section>

                {/* table section */}

                <section className="bg-richblack-800 border border-richblack-700 rounded-2xl overflow-hidden shadow-lg">

                    {/* table header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-5 py-5 border-b border-richblack-700">
                        <div>
                            <h2 className="text-richblack-5 text-lg font-semibold">Contact Messages</h2>
                            <p className="text-richblack-400 text-sm mt-1">Manage and track all incoming inquiries.</p>
                        </div>

                        <span className="text-xs font-medium text-richblack-300 bg-richblack-700 px-3 py-2 rounded-lg">{contactMessage?.data?.length || 0} Total Messages</span>
                    </div>

                    {(activeFilter === "All" && contactMessage?.data?.length > 0) || (activeFilter === "Pending" && contactMessage.pendingContactMessage.length > 0) || (activeFilter === "In Progress" && contactMessage.inProgressContactMessage.length > 0) || (activeFilter === "Resolved" && contactMessage.completedContactMessage.length > 0) ? (

                        <div className="overflow-x-auto">

                            <Table className="w-full text-left border-collapse">

                                {/* table head */}
                                <Thead>
                                    <Tr className="bg-richblack-900/80 border-b border-richblack-700">

                                        <Th className="py-4 px-5 text-xs font-semibold uppercase tracking-wider text-richblack-400 whitespace-nowrap">
                                            Sender
                                        </Th>

                                        <Th className="py-4 px-5 text-xs font-semibold uppercase tracking-wider text-richblack-400 whitespace-nowrap">
                                            Phone
                                        </Th>

                                        <Th className="py-4 px-5 text-xs font-semibold uppercase tracking-wider text-richblack-400">
                                            Message
                                        </Th>

                                        <Th className="py-4 px-5 text-xs font-semibold uppercase tracking-wider text-richblack-400 whitespace-nowrap">
                                            Submitted On
                                        </Th>

                                        <Th className="py-4 px-5 text-xs font-semibold uppercase tracking-wider text-richblack-400 whitespace-nowrap">
                                            Status
                                        </Th>

                                        <Th className="py-4 px-5 text-xs font-semibold uppercase tracking-wider text-richblack-400 whitespace-nowrap text-center">
                                            Actions
                                        </Th>

                                    </Tr>
                                </Thead>

                                {/* table body */}
                                <Tbody>

                                    {contactMessage.data.map((data) => {

                                        const statusStyles = { "Pending": "bg-yellow-200/10 text-yellow-100 border-yellow-200/30", "In Progress": "bg-blue-200/10 text-blue-200 border-blue-200/30", "Resolved": "bg-caribbeangreen-200/10 text-caribbeangreen-100 border-caribbeangreen-200/30" };

                                        const statusClass = statusStyles[data?.status] || "bg-richblack-700 text-richblack-200 border-richblack-600";

                                        const initials = `${data?.firstName?.[0] || ""}${data?.lastName?.[0] || ""}`.toUpperCase();

                                        const formattedDate = data?.createdAt && !Number.isNaN(new Date(data.createdAt).getTime()) ? new Date(data.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "N/A";

                                        return (

                                            <Tr key={data?._id || data?.id} className="border-b border-richblack-700/60 hover:bg-richblack-700/30 transition-all duration-200 group">

                                                {/* SENDER */}
                                                <Td className="py-5 px-5">

                                                    <div className="flex items-center gap-3 min-w-[220px]">

                                                        <div className="h-11 w-11 shrink-0 flex items-center justify-center rounded-xl border border-richblack-600 bg-richblack-900 shadow-sm">

                                                            <span className="text-sm font-bold text-yellow-100">
                                                                {initials || "?"}
                                                            </span>

                                                        </div>

                                                        <div className="flex flex-col gap-1 min-w-0">

                                                            <p className="text-sm font-semibold text-richblack-5 group-hover:text-yellow-100 transition-colors">
                                                                {data?.firstName} {data?.lastName}
                                                            </p>

                                                            <p className="text-xs text-richblack-400 truncate max-w-[180px]">
                                                                {data?.email || "No email"}
                                                            </p>

                                                        </div>

                                                    </div>

                                                </Td>


                                                {/* PHONE */}
                                                <Td className="py-5 px-5">

                                                    <div className="flex items-center gap-2 min-w-[120px]">
                                                        <Phone size={18} className="text-richblack-400" />
                                                        <p className="text-sm text-richblack-200 whitespace-nowrap">
                                                            {data?.countryCode} {data?.phone}
                                                        </p>

                                                    </div>

                                                </Td>


                                                {/* MESSAGE */}
                                                <Td className="py-5 px-5">

                                                    <div className="min-w-[200px] max-w-[280px]">

                                                        <p className="text-sm text-richblack-300 leading-relaxed line-clamp-2 break-words">
                                                            {data?.message || "No message provided"}
                                                        </p>

                                                        {data?.topic && (
                                                            <span className="inline-block mt-2 text-[11px] text-yellow-100 bg-yellow-200/10 border border-yellow-200/10 px-2 py-1 rounded-md">
                                                                {data.topic}
                                                            </span>
                                                        )}

                                                    </div>

                                                </Td>


                                                {/* DATE */}
                                                <Td className="py-5 px-5">

                                                    <div className="flex flex-col gap-1 min-w-[110px]">

                                                        <p className="text-sm text-richblack-200 whitespace-nowrap">
                                                            {formattedDate}
                                                        </p>

                                                        <p className="text-xs text-richblack-500">
                                                            {data?.createdAt && !Number.isNaN(new Date(data.createdAt).getTime()) ? new Date(data.createdAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) : ""}
                                                        </p>

                                                    </div>

                                                </Td>


                                                {/* STATUS */}
                                                <Td className="py-5 px-5">
                                                    <div className="min-w-[140px]">
                                                        <select name="status" value={data?.status || "Pending"} className={`w-full px-3 py-2 rounded-lg border text-xs font-semibold outline-none cursor-pointer transition-all focus:ring-1 focus:ring-yellow-100/50 ${statusClass} bg-richblack-900`}>

                                                            <option value="Pending">
                                                                Pending
                                                            </option>

                                                            <option value="In Progress">
                                                                In Progress
                                                            </option>

                                                            <option value="Resolved">
                                                                Resolved
                                                            </option>

                                                        </select>

                                                </div>

                                            </Td>


                                                {/* ACTIONS */ }
                                        <Td className="py-5 px-5">

                                            <div className="flex items-center justify-center gap-2 min-w-[130px]">

                                                <button type="button" onClick={() => { setViewMessage(true); setModalData(data) }} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-richblack-700 border border-richblack-600 text-richblack-200 hover:text-yellow-100 hover:border-yellow-100/50 hover:bg-richblack-600 transition-all duration-200 text-xs font-medium whitespace-nowrap cursor-pointer">
                                                    View / Manage
                                                </button>

                                                <button type="button" title="Delete message" onClick={() => deleteHandle(data?._id)} className="p-2 rounded-lg bg-richblack-900 border border-richblack-700 text-richblack-400 hover:text-pink-200 hover:border-pink-200/50 hover:bg-pink-200/10 transition-all duration-200 cursor-pointer">
                                                    <Trash2 size={17} />
                                                </button>

                                            </div>

                                        </Td>

                                            </Tr>

                                );

                                    })}

                            </Tbody>

                        </Table>

                        </div>

        ) : (

            /* EMPTY STATE */
            <div className="flex flex-col items-center justify-center py-16 px-5">

                <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-richblack-700 border border-richblack-600 mb-5">
                    <SearchIcon size={28} className="text-richblack-300" />
                </div>

                <h3 className="text-lg font-semibold text-richblack-5 mb-2">
                    No Messages Found
                </h3>

                <p className="text-sm text-richblack-400 text-center max-w-sm">
                    There are currently no contact messages available.
                    New inquiries will appear here.
                </p>

            </div>

        )
}

                </section >


            </div >
        )
    );
};

export default Reach;