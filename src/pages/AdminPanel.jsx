import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/core/adminDashboard/AdminSidebar";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAdminDashboardData } from "../services/operations/profileAPI";
import { fetchCourseCategories } from "../services/operations/courseDetailsAPI";
import { setCategories } from "../slice/adminSlice";

const AdminPanel = () => {
    const [, setReviewModal] = useState(false);
    const { token } = useSelector((state) => state.auth);
    const { filter } = useSelector((state) => state.admin);
    const dispatch = useDispatch();

    useEffect(() => {
        if (!token) return;
        const loadAdminState = async () => {
            await getAdminDashboardData(token, filter, dispatch);
            const categoryResponse = await fetchCourseCategories();
            dispatch(setCategories(categoryResponse || []));
        };
        loadAdminState();
        // Hydrate initial admin state once on panel mount / token change
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [token]);

    return (
        <div className="relative flex min-h-[calc(100vh-3.5rem)]">
            <AdminSidebar setReviewModal={setReviewModal} />
            <div className="h-[calc(100vh-3.5rem)] flex-1 overflow-auto">
                <div className="mx-auto w-11/12 max-w-[1000px] py-10">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;
