import { toast } from "react-hot-toast"

import { setLoading, setUser } from "../../slice/profileSlice";
import { apiConnector } from "../apiConnector"
import { profileEndpoints } from "../apis"
import { logout } from "./authAPI"

const {GET_USER_DETAILS_API, GET_USER_ENROLLED_COURSES_API, GET_INSTRUCTOR_DATA_API, GET_ADMIN_DATA_API} = profileEndpoints

export function getUserDetails(token, navigate) {
  return async (dispatch) => {
    const toastId = toast.loading("Loading...")
    dispatch(setLoading(true))
    try {
      const response = await apiConnector("GET", GET_USER_DETAILS_API, null, {
        Authorization: `Bearer ${token}`,
      })
      console.log("GET_USER_DETAILS API RESPONSE............", response)

      if (!response.data.success) {
        throw new Error(response.data.message)
      }
      const userImage = response.data.data.image
        ? response.data.data.image
        : `https://api.dicebear.com/5.x/initials/svg?seed=${response.data.data.firstName} ${response.data.data.lastName}`
      dispatch(setUser({ ...response.data.data, image: userImage }))
    } catch (error) {
      console.log("GET_USER_DETAILS API ERROR............", error)
      // Only logout if the token is actually invalid (401 Unauthorized)
      // For other errors (network issues, server down), keep the user logged in
      // using the data already in localStorage
      if (error.response?.status === 401) {
        dispatch(logout(navigate))
        toast.error("Session expired. Please login again.")
      } else {
        // Fall back to localStorage user data if available
        const storedUser = localStorage.getItem("user")
        if (storedUser) {
          dispatch(setUser(JSON.parse(storedUser)))
        }
        toast.error("Could Not Get User Details")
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
    console.log(
      "GET_USER_ENROLLED_COURSES_API API RESPONSE............",
      response
    )

    if (!response.data.success) {
      throw new Error(response.data.message || "Could Not Get Enrolled Courses")
    }
    result = response.data.data;
  } catch (error) {
    console.log("GET_USER_ENROLLED_COURSES_API API ERROR............", error)
    toast.error("Could Not Get Enrolled Courses")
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
    console.log("GET_INSTRUCTOR_DATA_API API RESPONSE............", response)
     if(!response?.data?.success){
      throw new Error(response.data.message)
    }
    result = response?.data
  } catch (error) {
    console.log("GET_INSTRUCTOR_DATA_API API ERROR............", error)
    toast.error("Could Not Get Instructor Data")
  }
  toast.dismiss(toastId)
  return result
}


export async function getAdminDashboardData(token, filter) {
  const toastId = toast.loading("Loading...");
  let result = {};
  try {
    const response = await apiConnector(
      "GET",
      GET_ADMIN_DATA_API,
      null,
      { Authorization: `Bearer ${token}` },
      filter ? { filter } : null
    );
    if(!response?.data?.success){
      throw new Error(response?.data?.message);
    }
    result = response?.data?.data || {};
  } catch (error) {
    console.log("GET_ADMIN_DATA_API_ ERROR.........", error);
    toast.error("Could not get Admin data");
  }
  toast.dismiss(toastId);
  return result;
}