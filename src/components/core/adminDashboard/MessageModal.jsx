
import { useState } from "react";
import { Check, Copy, ReplyIcon, X, Clock, Loader2, CircleCheck } from "lucide-react";
import toast from "react-hot-toast";
import { updateContactStatusData } from "../../../data/adminData";
import { updateContactMessage } from "../../../services/operations/contactAPI";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

const MessageModal = ({ modalData, setViewMessage }) => {

    const { token } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    // Store selected status as a string
    const [active, setActive] = useState(modalData?.status || "Pending");

    const [emailCopy, setEmailCopy] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);

    // Status styles
    const statusStyles = {
        "Pending": {
            color: "text-yellow-100",
            border: "border-yellow-200",
            background: "bg-yellow-200/10",
            icon: Clock
        },
        "In Progress": {
            color: "text-blue-200",
            border: "border-blue-200",
            background: "bg-blue-200/10",
            icon: Loader2
        },
        "Resolved": {
            color: "text-caribbeangreen-100",
            border: "border-caribbeangreen-200",
            background: "bg-caribbeangreen-200/10",
            icon: CircleCheck
        }
    };

    // Copy email
    const copyToClipboard = async (email) => {
        try {
            if (!email) {
                toast.error("Email not available");
                return;
            }

            await navigator.clipboard.writeText(email);

            setEmailCopy(true);
            toast.success("Email copied successfully");

            setTimeout(() => {
                setEmailCopy(false);
            }, 1500);

        } catch (error) {
            // console.log("Copy email error:", error);
            toast.error("Unable to copy email");
        }
    };

    // Update contact message status
    const onSubmitHandler = async () => {

        if (isUpdating) return;

        if (active === modalData?.status) {
            toast("No changes detected");
            return;
        }

        try {
            setIsUpdating(true);

            // console.log({ contactMessageId: modalData?._id, status: active })

            const response = await updateContactMessage({ contactMessageId: modalData?._id, status: active }, token, dispatch);

            if (response) {
                setViewMessage(false);
            }

        } catch (error) {
            // console.log("Update status error:", error);
        } finally {
            setIsUpdating(false);
        }
    };

    const formattedDate = modalData?.createdAt ? new Date(modalData.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "N/A";

    return (

        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-richblack-900/70 backdrop-blur-sm p-4">

            <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-richblack-800 border border-richblack-700 rounded-2xl shadow-2xl">
                {/* HEADER */}
                <div className="flex items-center justify-between p-5 border-b border-richblack-700">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-yellow-200/10 text-yellow-100 font-bold text-lg">
                            {(modalData?.firstName?.[0] || "").toUpperCase()}
                            {(modalData?.lastName?.[0] || "").toUpperCase()}
                        </div>

                        <div>
                            <h2 className="text-lg font-semibold text-richblack-5">
                                {modalData?.firstName} {modalData?.lastName}
                            </h2>

                            <p className="text-sm text-richblack-400">
                                Contact Inquiry
                            </p>
                        </div>

                    </div>

                    <button type="button" onClick={() => setViewMessage(false)} disabled={isUpdating} className="p-2 rounded-lg bg-richblack-900 text-richblack-400 hover:text-pink-200 transition-colors cursor-pointer">
                        <X size={20} />
                    </button>

                </div>


                {/* MODAL BODY */}
                <div className="flex flex-col gap-6 p-5">

                    {/* CONTACT DETAILS */}
                    <section className="flex flex-col gap-3">

                        <h3 className="text-xs font-semibold uppercase tracking-wider text-richblack-400">
                            Contact Information
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                            {/* EMAIL */}
                            <div className="p-4 rounded-xl bg-richblack-900 border border-richblack-700">

                                <p className="text-xs text-richblack-400 mb-2">
                                    Email Address
                                </p>

                                <div className="flex items-center justify-between gap-2">

                                    <p className="text-sm text-richblack-5 break-all select-none">
                                        {modalData?.email}
                                    </p>

                                    <button type="button" onClick={() => copyToClipboard(modalData?.email)} className="shrink-0 p-2 rounded-lg bg-richblack-700 text-richblack-300 hover:text-yellow-100 cursor-pointer">
                                        {emailCopy ? <Check size={15} /> : <Copy size={15} />}
                                    </button>

                                </div>

                                <Link to={`mailto:${modalData?.email}`} className="inline-block mt-3 text-xs text-yellow-100">
                                    Send Email
                                </Link>

                            </div>


                            {/* PHONE */}
                            <div className="p-4 rounded-xl bg-richblack-900 border border-richblack-700">

                                <p className="text-xs text-richblack-400 mb-2">
                                    Phone Number
                                </p>

                                <p className="text-sm text-richblack-5 select-none">
                                    {modalData?.countryCode} {modalData?.phone}
                                </p>

                                <Link to={`tel:${modalData?.countryCode || ""}${modalData?.phone || ""}`} className="inline-block mt-3 text-xs text-yellow-100">
                                    Call Contact
                                </Link>

                            </div>

                        </div>

                    </section>


                    {/* MESSAGE */}
                    <section className="flex flex-col gap-3">

                        <div className="flex items-center justify-between gap-2">

                            <h3 className="text-xs font-semibold uppercase tracking-wider text-richblack-400">
                                Inquiry Message
                            </h3>

                            <p className="text-xs text-richblack-400">
                                {formattedDate}
                            </p>

                        </div>

                        <div className="bg-richblack-900 text-richblack-200 p-5 rounded-xl border border-richblack-700">

                            {modalData?.topic && (
                                <span className="inline-block mb-3 px-3 py-1 rounded-full bg-yellow-200/10 text-yellow-100 text-xs select-none">
                                    {modalData.topic}
                                </span>
                            )}

                            <p className="text-sm leading-7 whitespace-pre-wrap break-words select-none">
                                {modalData?.message}
                            </p>

                        </div>

                    </section>


                    {/* STATUS UPDATE */}
                    <section className="flex flex-col gap-4">

                        <div>
                            <h3 className="text-sm font-semibold text-richblack-5">
                                Update Progress Status
                            </h3>

                            <p className="text-xs text-richblack-400 mt-1">
                                Select the current status of this inquiry.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

                            {updateContactStatusData.map((data) => {

                                const selected = active === data.name;
                                const style = statusStyles[data.name];
                                const StatusIcon = style.icon;

                                return (
                                    <button type="button" key={data.id} disabled={isUpdating} onClick={() => setActive(data.name)} className={`flex items-center justify-center gap-2 px-3 py-3 rounded-xl border transition-all duration-200 ${selected ? `${style.background} ${style.border} ${style.color}` : "bg-richblack-900 border-richblack-700 text-richblack-400 hover:border-richblack-500"} cursor-pointer`}>

                                        <StatusIcon size={17} />

                                        <span className="text-sm font-medium">
                                            {data.name}
                                        </span>

                                        {selected && <Check size={15} />}

                                    </button>

                                );

                            })}

                        </div>

                    </section>

                </div>


                {/* FOOTER */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-5 border-t border-richblack-700">

                    <Link to={`mailto:${modalData?.email}`} className="flex items-center justify-center gap-2 px-4 py-2.5 w-full sm:w-auto bg-richblack-700 text-richblack-200 hover:bg-richblack-600 rounded-lg text-sm transition-colors">
                        <ReplyIcon size={17} />
                        Reply Via Email
                    </Link>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <button type="button" disabled={isUpdating} onClick={() => setViewMessage(false)} className="flex-1 sm:flex-none px-4 py-2.5 rounded-lg bg-richblack-700 text-richblack-300 hover:bg-richblack-600 text-sm cursor-pointer">
                            Cancel
                        </button>

                        <button type="button" disabled={isUpdating || active === modalData?.status} onClick={onSubmitHandler} className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-yellow-100 text-richblack-900 hover:bg-yellow-50 font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer`}>

                            {isUpdating ? (
                                <>
                                    <Loader2 size={16} className="animate-spin" />
                                    Updating...
                                </>
                            ) : (
                                <>
                                    <Check size={16} />
                                    Update Progress
                                </>
                            )}

                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default MessageModal;
