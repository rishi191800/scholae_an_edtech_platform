// importing toast
import toast from "react-hot-toast"
// importing apiConnector
import { apiConnector } from "../apiConnector";

// importing ratings endpoint
import { ratingsEndpoints } from "../apis";
import { getApiErrorMessage } from "../../utils/errorHandler";
// importing function
const { CREATE_RATING_API, GET_ALL_RATING_API, GET_AVERAGE_RATING_API } = ratingsEndpoints

// create a rating for course
export const createRating = async (data, token) => {
  const toastId = toast.loading("Loading...")
  let success = false;
  try {
    const response = await apiConnector("POST", CREATE_RATING_API, data, {
      Authorization: `Bearer ${token}`,
    })
    // console.log("CREATE RATING API RESPONSE............", response)
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || "Could not create rating.")
    }
    toast.success("Rating Created")
    success = true
  } catch (error) {
    success = false
    // console.log("CREATE RATING API ERROR............", error)
    toast.error(getApiErrorMessage(error, "Could not submit your review."))
  }
  toast.dismiss(toastId)
  return success
}

// get all ratings of a course
export const getAllRatings = async () => {
  const toastId = toast.loading("Loading...")
  let success = false;
  try {
    const response = await apiConnector("GET", GET_ALL_RATING_API)
    // console.log("GET ALL RATING API RESPONSE............", response)
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || "Could not load ratings.")
    }
    success = true
    toast.dismiss(toastId);
    return response?.data?.data;
  } catch (error) {
    success = false
    // console.log("GET ALL RATING API ERROR............", error)
    toast.error(getApiErrorMessage(error, "Could not load ratings."))
    toast.dismiss(toastId);
    return success;
  }
}

// get average rating of a course
export const getAverageRating = async () => {
  const toastId = toast.loading("Loading...")
  let success = false;
  try {
    const response = await apiConnector("GET", GET_AVERAGE_RATING_API)
    // console.log("GET AVERAGE RATING API RESPONSE............", response)
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || "Could not get average rating.")
    }
    toast.success("Average Rating Fetched")
    success = true
  } catch (error) {
    success = false
    // console.log("GET AVERAGE RATING API ERROR............", error)
    toast.error(getApiErrorMessage(error, "Could not load average rating."))
  }
  toast.dismiss(toastId)
  return success
}
