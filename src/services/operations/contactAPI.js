import { toast } from "react-hot-toast"

import { setLoading, setUser } from "../../slice/profileSlice";
import { setAdminData } from "../../slice/adminSlice";

import { apiConnector } from "../apiConnector"
import { contactUsEndpoint } from "../apis"
import { getApiErrorMessage } from "../../utils/errorHandler";

const { CREATE_CONTACT_MESSAGE_API, UPDATE_CONTACT_MESSAGE_API, GET_ALL_CONTACT_MESSAGES_API, DELETE_CONTACT_MESSAGE_API } = contactUsEndpoint;

export const createContactMessage = async (data, token, dispatch) => {
  let result = null;
  const toastId = toast.loading("Loading...");
  try {
    const response = await apiConnector("POST", CREATE_CONTACT_MESSAGE_API, data, { Authorization: `Bearer ${token}` });
    // console.log("Create contact response api ......", response);
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || response?.data?.error || "Could not submit contact message");
    }
    dispatch(setAdminData(response?.data?.data));
    toast.success("Contact message submitted successfully");
    result = response?.data?.data;
  } catch (error) {
    // console.log("CREATE CONTACT MESSAGE API ERROR ........... ", error);
    toast.error(getApiErrorMessage(error, "Could not submit contact message."));
  }
  toast.dismiss(toastId);
  return result;
}

export const updateContactMessage = async (data, token, dispatch) => {
  let result = null;
  const toastId = toast.loading("Loading...");
  try {
    const response = await apiConnector("POST", UPDATE_CONTACT_MESSAGE_API, data, { Authorization: `Bearer ${token}` });
    // console.log("Update Contact response api ......", response);
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || response?.data?.error || "Could not update contact message");
    }
    dispatch(setAdminData(response?.data?.data));
    toast.success("Contact message updated successfully");
    result = response?.data?.data;
  } catch (error) {
    // console.log("UPDATE CONTACT MESSAGE API ERROR ........... ", error);
    toast.error(getApiErrorMessage(error, "Could not update contact message."));
  }
  toast.dismiss(toastId);
  return result;
}

export const getAllContactMessages = async (token, dispatch) => {
  let result = null;
  const toastId = toast.loading("Loading...");
  try {
    const response = await apiConnector("GET", GET_ALL_CONTACT_MESSAGES_API, null, { Authorization: `Bearer ${token}` });
    // console.log("Get contact message api response is ........", response);
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || response?.data?.error || "Could not fetch contact messages");
    }
    if (response.data?.data?.length) {
      toast.success("Contact messages fetched successfully");
    }
    dispatch(setAdminData(response?.data));
    result = response?.data;
  } catch (error) {
    // console.log("GET ALL CONTACT MESSAGES API ERROR ........... ", error);
    toast.error(getApiErrorMessage(error, "Could not load contact messages."));
  }
  toast.dismiss(toastId);
  return result;
}

export const deleteContactMessage = async (data, token) => {
  const toastId = toast.loading("Loading...");
  try {
    const response = await apiConnector("DELETE", DELETE_CONTACT_MESSAGE_API, data, { Authorization: `Bearer ${token}` });
    // console.log("Delete contact response api ......", response);
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || response?.data?.error || "Could not delete contact message");
    }
    toast.success("Contact message deleted successfully");
  } catch (error) {
    // console.log("DELETE CONTACT MESSAGE API ERROR ........... ", error);
    toast.error(getApiErrorMessage(error, "Could not delete contact message."));
  }
  toast.dismiss(toastId);
}