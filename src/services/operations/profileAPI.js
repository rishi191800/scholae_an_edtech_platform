import { toast } from "react-hot-toast"

import { setLoading, setUser } from "../../slice/profileSlice";
import {
  setAdminData,
  setAdminLoading,
  setAllCourses,
  setAutoApproveCourses,
  setCommissionPercent,
  setMaintenanceMode,
  setPaymentDetails,
  setStudentData,
} from "../../slice/adminSlice";

import { apiConnector } from "../apiConnector"
import { profileEndpoints } from "../apis"
import { logout } from "./authAPI"
import { getApiErrorMessage } from "../../utils/errorHandler";

const {
  GET_USER_DETAILS_API,
  GET_USER_ENROLLED_COURSES_API,
  GET_INSTRUCTOR_DATA_API,
  GET_ADMIN_DATA_API,
  CHANGE_USER_STATUS_API,
  CREATE_QUERY_API,
  UPDATE_QUERY_API,
  GET_ALL_QUERY_API,
  GET_ADMIN_SETTING_API,
  UPDATE_ADMIN_SETTING_API,
  GET_MAINTENANCE_STATUS_API,
} = profileEndpoints

export function getUserDetails(token, navigate) {
  return async (dispatch) => {
    const toastId = toast.loading("Loading...")
    dispatch(setLoading(true))
    try {
      const response = await apiConnector("GET", GET_USER_DETAILS_API, null, {
        Authorization: `Bearer ${token}`,
      })
      // console.log("GET_USER_DETAILS API RESPONSE............", response)

      if (!response.data.success) {
        throw new Error(response.data.message)
      }
      const userImage = response.data.data.image
        ? response.data.data.image
        : `https://api.dicebear.com/5.x/initials/svg?seed=${response.data.data.firstName} ${response.data.data.lastName}`
      dispatch(setUser({ ...response.data.data, image: userImage }))
    } catch (error) {
      // console.log("GET_USER_DETAILS API ERROR............", error)
      // Only logout if the token is actually invalid (401 Unauthorized)
      // For other errors (network issues, server down), keep the user logged in
      // using the data already in localStorage
      if (error.response?.status === 401 || error.response?.status === 403) {
        dispatch(logout(navigate))
        toast.error(getApiErrorMessage(error, "Session expired. Please log in again."))
      } else {
        // Fall back to localStorage user data if available
        const storedUser = localStorage.getItem("user")
        if (storedUser) {
          dispatch(setUser(JSON.parse(storedUser)))
        }
        toast.error(getApiErrorMessage(error, "Could not get user details."))
      }
    }
    toast.dismiss(toastId)
    dispatch(setLoading(false))
  }
}

export async function getUserEnrolledCourses(token) {
  const toastId = toast.loading("Loading...")
  let result = []
  try {
    const response = await apiConnector("GET", GET_USER_ENROLLED_COURSES_API, null,
      {
        Authorization: `Bearer ${token}`,
      }
    )

    if (!response.data.success) {
      throw new Error(response.data.message || "Could Not Get Enrolled Courses")
    }
    result = response.data.data;
  } catch (error) {
    // console.log("GET_USER_ENROLLED_COURSES_API API ERROR............", error)
    toast.error(getApiErrorMessage(error, "Could not get enrolled courses."))
  }
  toast.dismiss(toastId)
  return result
}

export async function getInstructorData(token) {
  const toastId = toast.loading("Loading...")
  let result = []
  try {
    const response = await apiConnector("GET", GET_INSTRUCTOR_DATA_API, null, {
      Authorization: `Bearer ${token}`,
    })
    // console.log("GET_INSTRUCTOR_DATA_API API RESPONSE............", response)
    if (!response?.data?.success) {
      throw new Error(response.data.message)
    }
    result = response?.data
  } catch (error) {
    // console.log("GET_INSTRUCTOR_DATA_API API ERROR............", error)
    toast.error(getApiErrorMessage(error, "Could not get instructor data."))
  }
  toast.dismiss(toastId)
  return result
}

export async function getAdminDashboardData(token, filter, dispatch) {
  const toastId = toast.loading("Loading...");
  if (dispatch) dispatch(setAdminLoading(true));
  let result = {};
  try {
    const response = await apiConnector("GET", GET_ADMIN_DATA_API, null, { Authorization: `Bearer ${token}` }, filter ? { filter } : null);

    if (!response?.data?.success) {
      throw new Error(response?.data?.message);
    }
    result = response?.data?.data || {};
    if (dispatch) {
      dispatch(setAdminData(result));
      dispatch(setAllCourses(result?.allCourse || []));
      dispatch(setStudentData(result?.allStudents || []));
      dispatch(setPaymentDetails(result?.paymentDetails || []));
    }
  } catch (error) {
    // console.log("GET_ADMIN_DATA_API_ ERROR.........", error);
    toast.error(getApiErrorMessage(error, "Could not get admin dashboard data."));
  }
  if (dispatch) dispatch(setAdminLoading(false));
  toast.dismiss(toastId);
  return result;
}

export async function getMaintenanceStatus(dispatch) {
  let maintenanceMode = false;
  try {
    const response = await apiConnector("GET", GET_MAINTENANCE_STATUS_API);
    if (response?.data?.success) {
      maintenanceMode = Boolean(response?.data?.data?.maintenanceMode);
      if (dispatch) {
        dispatch(setMaintenanceMode(maintenanceMode));
      }
    }
  } catch (error) {
    // console.log("GET_MAINTENANCE_STATUS_API ERROR.........", error);
  }
  return maintenanceMode;
}

export async function getAdminSetting(token, dispatch) {
  let result = null;
  if (dispatch) dispatch(setAdminLoading(true));
  try {
    const response = await apiConnector("GET", GET_ADMIN_SETTING_API, null, {
      Authorization: `Bearer ${token}`,
    });
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || "Could not fetch admin settings");
    }
    result = response?.data?.data;
    if (dispatch && result) {
      dispatch(setCommissionPercent(result.commissionPercent ?? 20));
      dispatch(setAutoApproveCourses(Boolean(result.autoApproveCourses)));
      dispatch(setMaintenanceMode(Boolean(result.maintenanceMode)));
    }
  } catch (error) {
    // console.log("GET_ADMIN_SETTINGS_API ERROR.........", error);
    toast.error(getApiErrorMessage(error, "Could not load platform settings."));
  }
  if (dispatch) dispatch(setAdminLoading(false));
  return result;
}

export async function updateAdminSetting(data, token, dispatch) {
  const toastId = toast.loading("Saving settings...");
  let result = null;
  try {
    const response = await apiConnector("PUT", UPDATE_ADMIN_SETTING_API, data, {
      Authorization: `Bearer ${token}`,
    });
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || "Could not update admin settings");
    }
    result = response?.data?.data;
    if (dispatch && result) {
      dispatch(setCommissionPercent(result.commissionPercent ?? 20));
      dispatch(setAutoApproveCourses(Boolean(result.autoApproveCourses)));
      dispatch(setMaintenanceMode(Boolean(result.maintenanceMode)));
    }
    toast.success("Platform settings saved");
  } catch (error) {
    // console.log("UPDATE_ADMIN_SETTINGS_API ERROR.........", error);
    toast.error(getApiErrorMessage(error, "Failed to update platform settings."));
  }
  toast.dismiss(toastId);
  return result;
}

export const changeUserStatus = async (data, token) => {
  let result = null;
  const toastId = toast.loading("Loading...");
  try {
    const response = await apiConnector("POST", CHANGE_USER_STATUS_API, data, { Authorization: `Bearer ${token}` });
    // console.log("CHANGE USER STATUS API RESPONSE", response);
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || response?.data?.error || "Could not update user status");
    }
    toast.success("User status updated successfully");
    result = response?.data?.data;
  } catch (error) {
    // console.log("CHANGE USER STATUS API ERROR .......... ", error);
    toast.error(getApiErrorMessage(error, "Could not update user status."));
  }
  toast.dismiss(toastId);
  return result;
}

export const createQuery = async (data, token) => {
  let result = null;
  const toastId = toast.loading("Loading...");
  try {
    const response = await apiConnector("POST", CREATE_QUERY_API, data, { Authorization: `Bearer ${token}` });
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || response?.data?.error || "Could not submit query");
    }
    toast.success("Query created successfully");
    result = response?.data?.data;
  } catch (error) {
    // console.log("CREATE QUERY API ERROR ........... ", error);
    toast.error(getApiErrorMessage(error, "Could not submit support query."));
  }
  toast.dismiss(toastId);
  return result;
}

export const updateQuery = async (data, token) => {
  let result = null;
  const toastId = toast.loading("Loading...");
  try {
    const response = await apiConnector("POST", UPDATE_QUERY_API, data, { Authorization: `Bearer ${token}` });
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || response?.data?.error || "Could not update query");
    }
    toast.success("Query updated successfully");
    result = response?.data?.data;
  } catch (error) {
    // console.log("UPDATE QUERY API ERROR ........... ", error);
    toast.error(getApiErrorMessage(error, "Could not update support query."));
  }
  toast.dismiss(toastId);
  return result;
}

export const getAllQuery = async (token) => {
  let result = null;
  const toastId = toast.loading("Loading...");
  try {
    const response = await apiConnector("GET", GET_ALL_QUERY_API, null, { Authorization: `Bearer ${token}` });
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || response?.data?.error || "Could not fetch queries");
    }
    if (response.data?.data?.length) {
      toast.success("Query fetched successfully");
    }
    result = response?.data?.data;
  } catch (error) {
    // console.log("GET ALL QUERY API ERROR ........... ", error);
    toast.error(getApiErrorMessage(error, "Could not load support queries."));
  }
  toast.dismiss(toastId);
  return result;
}

export const createContactMessage = async (data, token) => {
  let result = null;
  const toastId = toast.loading("Loading...");
  try {
    const response = await apiConnector("POST", CREATE_CONTACT_MESSAGE_API, data, { Authorization: `Bearer ${token}` });
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || response?.data?.error || "Could not submit contact message");
    }
    toast.success("Contact message submitted successfully");
    result = response?.data?.data;
  } catch (error) {
    // console.log("CREATE CONTACT MESSAGE API ERROR ........... ", error);
    toast.error(getApiErrorMessage(error, "Could not submit contact message."));
  }
  toast.dismiss(toastId);
  return result;
}

export const updateContactMessage = async (data, token) => {
  let result = null;
  const toastId = toast.loading("Loading...");
  try {
    const response = await apiConnector("POST", UPDATE_CONTACT_MESSAGE_API, data, { Authorization: `Bearer ${token}` });
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || response?.data?.error || "Could not update contact message");
    }
    toast.success("Contact message updated successfully");
    result = response?.data?.data;
  } catch (error) {
    // console.log("UPDATE CONTACT MESSAGE API ERROR ........... ", error);
    toast.error(getApiErrorMessage(error, "Could not update contact message."));
  }
  toast.dismiss(toastId);
  return result;
}

export const getAllContactMessages = async (token) => {
  let result = null;
  const toastId = toast.loading("Loading...");
  try {
    const response = await apiConnector("GET", GET_ALL_CONTACT_MESSAGES_API, null, { Authorization: `Bearer ${token}` });
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || response?.data?.error || "Could not fetch contact messages");
    }
    if (response.data?.data?.length) {
      toast.success("Contact messages fetched successfully");
    }
    result = response?.data?.data;
  } catch (error) {
    // console.log("GET ALL CONTACT MESSAGES API ERROR ........... ", error);
    toast.error(getApiErrorMessage(error, "Could not load contact messages."));
  }
  toast.dismiss(toastId);
  return result;
}