import { toast } from "react-hot-toast"

import { apiConnector } from "../apiConnector"
import { catalogData } from "../apis"
import { getApiErrorMessage } from "../../utils/errorHandler"

export const getCatalogPageData = async (categoryId) => {
  const toastId = toast.loading("Loading...")
  let result = []
  try {
    const response = await apiConnector("POST", catalogData.CATALOGPAGEDATA_API, { categoryId: categoryId });
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || "Could not fetch category page data.")
    }
    result = response?.data
  } catch (error) {
    // console.log("CATALOGPAGEDATA_API API ERROR............", error)
    toast.error(getApiErrorMessage(error, "Could not load category courses."))
    result = error?.response?.data
  }
  toast.dismiss(toastId)
  return result
}
