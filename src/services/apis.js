const rawBaseUrl = (import.meta.env.VITE_REACT_APP_BASE_URL || "").replace(/\/+$/, "");
const BASE_URL = rawBaseUrl ? rawBaseUrl.endsWith("/api/v1") ? rawBaseUrl : `${rawBaseUrl}/api/v1` : "";

// AUTH ENDPOINTS
export const endpoints = {
  SENDOTP_API: BASE_URL + "/auth/sendOtp",
  SIGNUP_API: BASE_URL + "/auth/signup",
  LOGIN_API: BASE_URL + "/auth/login",
  RESETPASSTOKEN_API: BASE_URL + "/auth/reset-password-token",
  RESETPASSWORD_API: BASE_URL + "/auth/reset-password",
}

// PROFILE ENDPOINTS
export const profileEndpoints = {
  GET_USER_DETAILS_API: BASE_URL + "/profile/getUserDetails",
  GET_USER_ENROLLED_COURSES_API: BASE_URL + "/profile/getEnrolledCourses",
  GET_INSTRUCTOR_DATA_API: BASE_URL + "/profile/instructorDashboard",
  GET_ADMIN_DATA_API: BASE_URL + "/profile/adminDashboard",
  CHANGE_USER_STATUS_API: BASE_URL + "/profile/changeUserStatus",
  CREATE_QUERY_API: BASE_URL + "/profile/createQuery",
  UPDATE_QUERY_API: BASE_URL + "/profile/updateQuery",
  GET_ALL_QUERY_API: BASE_URL + "/profile/getAllQuery",
  GET_ADMIN_SETTING_API: BASE_URL + "/profile/getAdminSetting",
  UPDATE_ADMIN_SETTING_API: BASE_URL + "/profile/updateAdminSetting",
  GET_MAINTENANCE_STATUS_API: BASE_URL + "/profile/getMaintenanceStatus",
}

// STUDENTS ENDPOINTS
export const studentEndpoints = {
  COURSE_PAYMENT_API: BASE_URL + "/payment/capturePayment",
  COURSE_VERIFY_API: BASE_URL + "/payment/verifyPayment",
  SEND_PAYMENT_SUCCESS_EMAIL_API: BASE_URL + "/payment/sendPaymentSuccessEmail",
  PAYMENT_FAILED_API: BASE_URL + "/payment/paymentFailed",
}

// COURSE ENDPOINTS
export const courseEndpoints = {
  GET_ALL_COURSE_API: BASE_URL + "/course/getAllCourses",
  COURSE_DETAILS_API: BASE_URL + "/course/getCourseDetails",
  EDIT_COURSE_API: BASE_URL + "/course/editCourse",
  COURSE_CATEGORIES_API: BASE_URL + "/course/getAllCategories",
  CREATE_COURSE_API: BASE_URL + "/course/createCourse",
  CREATE_SECTION_API: BASE_URL + "/course/addSection",
  CREATE_SUBSECTION_API: BASE_URL + "/course/createSubSection",
  UPDATE_SECTION_API: BASE_URL + "/course/updateSection",
  UPDATE_SUBSECTION_API: BASE_URL + "/course/updateSubSection",
  GET_ALL_INSTRUCTOR_COURSES_API: BASE_URL + "/course/getInstructorCourses",
  DELETE_SECTION_API: BASE_URL + "/course/deleteSection",
  DELETE_SUBSECTION_API: BASE_URL + "/course/deleteSubSection",
  DELETE_COURSE_API: BASE_URL + "/course/deleteCourse",
  CHANGE_COURSE_STATUS_API: BASE_URL + "/course/changeCourseStatus",
  GET_FULL_COURSE_DETAILS_AUTHENTICATED: BASE_URL + "/course/getFullCourseDetails",
  LECTURE_COMPLETION_API: BASE_URL + "/course/updateCourseProgress",
  CREATE_CATEGORY_API: BASE_URL + "/course/createCategory",
  DELETE_CATEGORY_API: BASE_URL + "/course/deleteCategory",
  UPDATE_CATEGORY_API: BASE_URL + "/course/updateCategory",
}

// RATINGS AND REVIEWS
export const ratingsEndpoints = {
  GET_ALL_RATING_API: BASE_URL + "/course/getReviews",
  CREATE_RATING_API: BASE_URL + "/course/createRating",
  GET_AVERAGE_RATING_API: BASE_URL + "/course/getAverageRating",
}

// CATAGORIES API
export const categories = {
  GET_ALL_CATEGORIES_API: BASE_URL + "/course/getAllCategories",
}

// CATALOG PAGE DATA
export const catalogData = {
  CATALOGPAGEDATA_API: BASE_URL + "/course/getCategoryPageDetails",
}
// CONTACT-US API
export const contactUsEndpoint = {
  CREATE_CONTACT_MESSAGE_API: BASE_URL + "/contact/createContactMessage",
  UPDATE_CONTACT_MESSAGE_API: BASE_URL + "/contact/updateContactMessage",
  GET_ALL_CONTACT_MESSAGES_API: BASE_URL + "/contact/getAllContactMessages",
  DELETE_CONTACT_MESSAGE_API: BASE_URL + "/contact/deleteContactMessage",
}

// SETTINGS PAGE API
export const settingsEndpoints = {
  UPDATE_DISPLAY_PICTURE_API: BASE_URL + "/profile/updateProfilePicture",
  UPDATE_PROFILE_API: BASE_URL + "/profile/updateProfile",
  CHANGE_PASSWORD_API: BASE_URL + "/auth/changePassword",
  DELETE_PROFILE_API: BASE_URL + "/profile/deleteProfile",
}
