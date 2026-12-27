import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    adminData: {
        totalAmountEarned: 0,
        totalStudentsEnrolled: 0,
        totalInstructor: [],
        allStudents: [],
        allPublishedCourse: [],
        allCourseDrafts: [],
        allCourse: [],
        revenuePercentage: 0,
        revenueDifference: 0,
        currentMonthEarning: 0,
        pastMonthEarning: 0,
        commissionPercent: 20,
        autoApproveCourses: false,
        maintenanceMode: false,
        pendingContactMessage: [],
        inProgressMessage: [],
        completedMessage: [],
        analyticsChart: {
            labels: [],
            revenue: [],
            enrollments: [],
        },
    },

    allCourses: [],
    categories: [],
    studentData: [],

    // All payment transactions for admin dashboard
    paymentDetails: [],

    // Individual Razorpay order during checkout
    currentOrder: null,

    supportAndQueries: [],
    filter: "24 Hours",
    loading: false,
};

const adminSlice = createSlice({
    name: "admin",
    initialState,

    reducers: {
        setAdminData: (state, action) => {
            state.adminData = action.payload || initialState.adminData;
        },

        setAllCourses: (state, action) => {
            state.allCourses = action.payload || [];
        },

        setCategories: (state, action) => {
            state.categories = action.payload || [];
        },

        setStudentData: (state, action) => {
            state.studentData = action.payload || [];
        },

        setPaymentDetails: (state, action) => {
            state.paymentDetails = action.payload || [];
        },

        setCurrentOrder: (state, action) => {
            state.currentOrder = action.payload || null;
        },

        setSupportAndQueries: (state, action) => {
            state.supportAndQueries = action.payload || [];
        },

        setMaintenanceMode: (state, action) => {
            state.adminData.maintenanceMode = action.payload;
        },

        setAdminFilter: (state, action) => {
            state.filter = action.payload;
        },

        setAdminLoading: (state, action) => {
            state.loading = action.payload;
        },

        setCommissionPercent: (state, action) => {
            state.adminData.commissionPercent = action.payload;
        },

        setAutoApproveCourses: (state, action) => {
            state.adminData.autoApproveCourses = action.payload;
        },

        resetAdminState: () => initialState,
    },
});

export const {
    setAdminData,
    setAllCourses,
    setCategories,
    setStudentData,
    setPaymentDetails,
    setCurrentOrder,
    setSupportAndQueries,
    setMaintenanceMode,
    setAdminFilter,
    setAdminLoading,
    resetAdminState,
    setCommissionPercent,
    setAutoApproveCourses,
} = adminSlice.actions;

export default adminSlice.reducer;