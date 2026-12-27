import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Settings2, Percent, BookOpenCheck, Wrench, Save, ShieldCheck } from "lucide-react";
import { getAdminSetting, updateAdminSetting } from "../../../services/operations/profileAPI";

const ToggleSwitch = ({ enabled, onChange }) => (
    <button
        type="button"
        role="switch"
        aria-checked={enabled}
        onClick={onChange}
        className={`relative h-7 w-12 shrink-0 cursor-pointer rounded-full transition-colors duration-300 ${
            enabled ? "bg-caribbeangreen-200" : "bg-richblack-600"
        }`}
    >
        <span
            className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all duration-300 ${
                enabled ? "left-6" : "left-1"
            }`}
        />
    </button>
);

const AdminSettings = () => {
    const dispatch = useDispatch();
    const { token } = useSelector((state) => state.auth);
    const { adminData, loading } = useSelector((state) => state.admin);

    const [commission, setCommission] = useState(adminData?.commissionPercent ?? 20);
    const [autoApprove, setAutoApprove] = useState(Boolean(adminData?.autoApproveCourses));
    const [maintenance, setMaintenance] = useState(Boolean(adminData?.maintenanceMode));
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (!token) return;
        let isMounted = true;

        const loadSettings = async () => {
            const data = await getAdminSetting(token, dispatch);
            if (isMounted && data) {
                setCommission(data.commissionPercent ?? 20);
                setAutoApprove(Boolean(data.autoApproveCourses));
                setMaintenance(Boolean(data.maintenanceMode));
            }
        };

        loadSettings();
        return () => {
            isMounted = false;
        };
    }, [token, dispatch]);

    const handleSaveChanges = async () => {
        if (!token) return;
        setSaving(true);
        const updated = await updateAdminSetting(
            {
                commissionPercent: Number(commission),
                autoApproveCourses: autoApprove,
                maintenanceMode: maintenance,
            },
            token,
            dispatch
        );
        if (updated) {
            setCommission(updated.commissionPercent ?? 20);
            setAutoApprove(Boolean(updated.autoApproveCourses));
            setMaintenance(Boolean(updated.maintenanceMode));
        }
        setSaving(false);
    };

    const isInvalidCommission = commission === "" || Number(commission) < 0 || Number(commission) > 100;

    if (loading) {
        return (
            <div className="flex min-h-[calc(100vh-10rem)] w-full items-center justify-center">
                <div className="h-16 w-16 animate-spin rounded-full border-4 border-richblack-500 border-t-yellow-50" />
            </div>
        );
    }

    return (
        <div className="w-full pb-8 text-richblack-5">
            {/* Header */}
            <div className="mb-8 flex items-center gap-3">
                <div className="rounded-xl bg-yellow-50/10 p-3 text-yellow-50">
                    <Settings2 size={25} />
                </div>
                <div>
                    <h1 className="text-2xl font-semibold sm:text-3xl">Platform Settings</h1>
                    <p className="mt-1 text-sm text-richblack-400">
                        Manage your platform configuration and preferences.
                    </p>
                </div>
            </div>

            {/* Settings Card */}
            <section className="overflow-hidden rounded-2xl border border-richblack-700 bg-richblack-800">
                <div className="flex items-center gap-3 border-b border-richblack-700 px-5 py-5 sm:px-7">
                    <ShieldCheck className="text-yellow-50" size={21} />
                    <div>
                        <h2 className="text-lg font-semibold">General Configuration</h2>
                        <p className="mt-1 text-xs text-richblack-400 sm:text-sm">
                            Configure commission, course approval and system availability.
                        </p>
                    </div>
                </div>

                <div className="flex flex-col gap-6 p-4 sm:p-7">
                    {/* Commission */}
                    <div className="rounded-xl border border-richblack-700 bg-richblack-900/50 p-4 sm:p-5">
                        <div className="mb-4 flex items-start gap-3">
                            <div className="rounded-lg bg-yellow-50/10 p-2.5 text-yellow-50">
                                <Percent size={21} />
                            </div>
                            <div>
                                <h3 className="font-semibold">Platform Commission</h3>
                                <p className="mt-1 text-sm text-richblack-400">
                                    Percentage deducted from each course sale before instructor payout.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                            <div className="relative w-full sm:max-w-[220px]">
                                <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={commission}
                                    onChange={(e) => setCommission(e.target.value === "" ? "" : Number(e.target.value))}
                                    className="w-full rounded-xl border border-richblack-600 bg-richblack-800 px-4 py-3 pr-10 text-richblack-5 outline-none focus:border-yellow-50 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                                />
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 font-semibold text-richblack-400">
                                    %
                                </span>
                            </div>
                            <p className="text-xs text-richblack-400">Enter a value between 0 and 100.</p>
                        </div>
                    </div>

                    {/* Auto Approve */}
                    <div className="flex flex-col justify-between gap-4 rounded-xl border border-richblack-700 bg-richblack-900/50 p-4 sm:flex-row sm:items-center sm:p-5">
                        <div className="flex items-start gap-3">
                            <div className="rounded-lg bg-caribbeangreen-200/10 p-2.5 text-caribbeangreen-200">
                                <BookOpenCheck size={21} />
                            </div>
                            <div>
                                <h3 className="font-semibold">Auto-approve Instructor Courses</h3>
                                <p className="mt-1 max-w-xl text-sm text-richblack-400">
                                    When enabled, verified instructors can publish courses without manual admin review.
                                </p>
                                <p className={`mt-2 text-xs font-semibold ${autoApprove ? "text-caribbeangreen-200" : "text-richblack-400"}`}>
                                    {autoApprove ? "● Enabled" : "● Disabled"}
                                </p>
                            </div>
                        </div>
                        <ToggleSwitch enabled={autoApprove} onChange={() => setAutoApprove((prev) => !prev)} />
                    </div>

                    {/* Maintenance Mode */}
                    <div className="flex flex-col justify-between gap-4 rounded-xl border border-richblack-700 bg-richblack-900/50 p-4 sm:flex-row sm:items-center sm:p-5">
                        <div className="flex items-start gap-3">
                            <div className="rounded-lg bg-yellow-200/10 p-2.5 text-yellow-50">
                                <Wrench size={21} />
                            </div>
                            <div>
                                <h3 className="font-semibold">Maintenance Mode</h3>
                                <p className="mt-1 max-w-xl text-sm text-richblack-400">
                                    Temporarily disable student sign-up and checkout while performing server updates.
                                </p>
                                <p className={`mt-2 text-xs font-semibold ${maintenance ? "text-yellow-50" : "text-richblack-400"}`}>
                                    {maintenance ? "● Active" : "● Inactive"}
                                </p>
                            </div>
                        </div>
                        <ToggleSwitch enabled={maintenance} onChange={() => setMaintenance((prev) => !prev)} />
                    </div>
                </div>

                {/* Footer */}
                <div className="flex flex-col-reverse gap-4 border-t border-richblack-700 bg-richblack-900/40 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                    <p className="text-xs text-richblack-400">Remember to save your changes before leaving.</p>
                    <button
                        type="button"
                        onClick={handleSaveChanges}
                        disabled={saving || isInvalidCommission}
                        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-yellow-50 px-6 py-3 font-semibold text-richblack-900 transition-all hover:bg-yellow-100 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 sm:w-fit"
                    >
                        <Save size={17} />
                        {saving ? "Saving..." : "Save Changes"}
                    </button>
                </div>
            </section>
        </div>
    );
};

export default AdminSettings;
