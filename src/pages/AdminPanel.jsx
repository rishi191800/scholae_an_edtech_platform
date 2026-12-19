import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/core/adminDashboard/AdminSidebar";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const AdminPanel = () => {

    const [reviewModal, setReviewModal] = useState(false);
    const {token} = useSelector((state) => state.auth);
    const dispatch = useDispatch();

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