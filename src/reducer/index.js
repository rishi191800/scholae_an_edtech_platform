import { combineReducers } from "@reduxjs/toolkit";
import authReducer from '../slice/authSlice';
import profileReducer from '../slice/profileSlice';
import cartReducer from '../slice/cartSlice';
import courseReducer from '../slice/courseSlice';
import viewCourseReducer from '../slice/viewCourseSlice';
import ratingAndReviewReducer from '../slice/ratingAndReviewSlice';
import adminReducer from '../slice/adminSlice';

const rootReducer = combineReducers({
    auth: authReducer,
    profile: profileReducer,
    cart: cartReducer,
    course: courseReducer,
    viewCourse: viewCourseReducer,
    ratingAndReview: ratingAndReviewReducer,
    admin: adminReducer,
});

export default rootReducer;