import { toast } from "react-hot-toast"

import { updateCompletedLectures } from "../../slice/viewCourseSlice";
// import { setLoading } from "../../slices/profileSlice";
import { apiConnector } from "../apiConnector"
import { categories, courseEndpoints } from "../apis"
import { getApiErrorMessage } from "../../utils/errorHandler";

const {
  COURSE_DETAILS_API,
  COURSE_CATEGORIES_API,
  GET_ALL_COURSE_API,
  CREATE_COURSE_API,
  EDIT_COURSE_API,
  CREATE_SECTION_API,
  CREATE_SUBSECTION_API,
  UPDATE_SECTION_API,
  UPDATE_SUBSECTION_API,
  DELETE_SECTION_API,
  DELETE_SUBSECTION_API,
  CHANGE_COURSE_STATUS_API,
  GET_ALL_INSTRUCTOR_COURSES_API,
  DELETE_COURSE_API,
  GET_FULL_COURSE_DETAILS_AUTHENTICATED,
  LECTURE_COMPLETION_API,
  CREATE_CATEGORY_API,
  UPDATE_CATEGORY_API,
  DELETE_CATEGORY_API,
} = courseEndpoints;
const {GET_ALL_CATEGORIES_API} = categories;

export const getAllCourses = async () => {
  const toastId = toast.loading("Loading...")
  let result = []
  try {
    const response = await apiConnector("GET", GET_ALL_COURSE_API)
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || "Could not fetch courses")
    }
    result = response?.data?.data
  } catch (error) {
    // console.log("GET_ALL_COURSE_API API ERROR............", error)
    toast.error(getApiErrorMessage(error, "Could not fetch courses."))
  }
  toast.dismiss(toastId)
  return result
}

export const fetchCourseDetails = async (courseId) => {
  const toastId = toast.loading("Loading...")
  //   dispatch(setLoading(true));
  let result = null
  try {
    const response = await apiConnector("POST", COURSE_DETAILS_API, {
      courseId,
    })
    // console.log("COURSE_DETAILS_API API RESPONSE............", response)

    if (!response.data.success) {
      throw new Error(response.data.message)
    }
    result = response.data
  } catch (error) {
    // console.log("COURSE_DETAILS_API API ERROR............", error)
    result = error.response.data
    // toast.error(error.response.data.message);
  }
  toast.dismiss(toastId)
  //   dispatch(setLoading(false));
  return result
}

// fetching the available course categories
export const fetchCourseCategories = async () => {
  let result = []
  try {
    const response = await apiConnector("GET", COURSE_CATEGORIES_API)
    // console.log("COURSE_CATEGORIES_API API RESPONSE............", response)
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || "Could not fetch course categories")
    }
    result = response?.data?.data
  } catch (error) {
    // console.log("COURSE_CATEGORY_API API ERROR............", error)
    toast.error(getApiErrorMessage(error, "Could not fetch course categories."))
  }
  return result
}

// add the course details
export const addCourseDetails = async (data, token) => {
  let result = null
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector("POST", CREATE_COURSE_API, data, {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    })
    // console.log("CREATE COURSE API RESPONSE............", response)
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || "Could not add course details")
    }
    toast.success("Course Details Added Successfully")
    result = response?.data?.data
  } catch (error) {
    // console.log("CREATE COURSE API ERROR............", error)
    toast.error(getApiErrorMessage(error, "Could not add course details."))
  }
  toast.dismiss(toastId)
  return result
}

// edit the course details
export const editCourseDetails = async (data, token) => {
  let result = null
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector("POST", EDIT_COURSE_API, data, {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    })
    // console.log("EDIT COURSE API RESPONSE............", response)
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || "Could not update course details")
    }
    toast.success("Course Details Updated Successfully")
    result = response?.data?.data
  } catch (error) {
    // console.log("EDIT COURSE API ERROR............", error)
    toast.error(getApiErrorMessage(error, "Could not update course details."))
  }
  toast.dismiss(toastId)
  return result
}

// create a section
export const createSection = async (data, token) => {
  let result = null
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector("POST", CREATE_SECTION_API, data, {
      Authorization: `Bearer ${token}`,
    })
    // console.log("CREATE SECTION API RESPONSE............", response)
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || "Could not create section")
    }
    toast.success("Course Section Created")
    result = response?.data?.data
  } catch (error) {
    // console.log("CREATE SECTION API ERROR............", error)
    toast.error(getApiErrorMessage(error, "Could not create section."))
  }
  toast.dismiss(toastId)
  return result
}

// create a subsection
export const createSubSection = async (data, token) => {
  let result = null
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector("POST", CREATE_SUBSECTION_API, data, {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    })
    // console.log("CREATE SUB-SECTION API RESPONSE............", response)
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || "Could not add lecture")
    }
    toast.success("Lecture Added")
    result = response?.data?.data
  } catch (error) {
    // console.log("CREATE SUB-SECTION API ERROR............", error)
    toast.error(getApiErrorMessage(error, "Could not add lecture."))
  }
  toast.dismiss(toastId)
  return result
}

// update a section
export const updateSection = async (data, token) => {
  let result = null
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector("POST", UPDATE_SECTION_API, data, {
      Authorization: `Bearer ${token}`,
    })
    // console.log("UPDATE SECTION API RESPONSE............", response)
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || "Could not update section")
    }
    toast.success("Course Section Updated")
    result = response?.data?.data
  } catch (error) {
    // console.log("UPDATE SECTION API ERROR............", error)
    toast.error(getApiErrorMessage(error, "Could not update section."))
  }
  toast.dismiss(toastId)
  return result
}

// update a subsection
export const updateSubSection = async (data, token) => {
  let result = null
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector("POST", UPDATE_SUBSECTION_API, data, {
      Authorization: `Bearer ${token}`,
    })
    // console.log("UPDATE SUB-SECTION API RESPONSE............", response)
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || "Could not update lecture")
    }
    toast.success("Lecture Updated")
    result = response?.data?.data
  } catch (error) {
    // console.log("UPDATE SUB-SECTION API ERROR............", error)
    toast.error(getApiErrorMessage(error, "Could not update lecture."))
  }
  toast.dismiss(toastId)
  return result
}

// delete a section
export const deleteSection = async (data, token) => {
  let result = null
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector("POST", DELETE_SECTION_API, data, {
      Authorization: `Bearer ${token}`,
    })
    // console.log("DELETE SECTION API RESPONSE............", response)
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || "Could not delete section")
    }
    toast.success("Course Section Deleted")
    result = response?.data?.data
  } catch (error) {
    // console.log("DELETE SECTION API ERROR............", error)
    toast.error(getApiErrorMessage(error, "Could not delete section."))
  }
  toast.dismiss(toastId)
  return result
}
// delete a subsection
export const deleteSubSection = async (data, token) => {
  let result = null
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector("POST", DELETE_SUBSECTION_API, data, {
      Authorization: `Bearer ${token}`,
    })
    // console.log("DELETE SUB-SECTION API RESPONSE............", response)
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || "Could not delete lecture")
    }
    toast.success("Lecture Deleted")
    result = response?.data?.data
  } catch (error) {
    // console.log("DELETE SUB-SECTION API ERROR............", error)
    toast.error(getApiErrorMessage(error, "Could not delete lecture."))
  }
  toast.dismiss(toastId)
  return result
}

export const changeCourseStatus = async (data, token) => {
  let result = null
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector("POST", CHANGE_COURSE_STATUS_API, data, {
      Authorization: `Bearer ${token}`,
    })
    // console.log("CHANGE COURSE STATUS API RESPONSE............", response)
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || "Could not change course status")
    }
    toast.success(`${response.data.data?.status} successfully`)
    result = response?.data?.data
  } catch (error) {
    // console.log("CHANGE COURSE STATUS API ERROR............", error)
    toast.error(getApiErrorMessage(error, "Could not change course status."))
  }
  toast.dismiss(toastId)
  return result
}

// fetching all courses under a specific instructor
export const fetchInstructorCourses = async (token) => {
  let result = []
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector(
      "GET",
      GET_ALL_INSTRUCTOR_COURSES_API,
      null,
      {
        Authorization: `Bearer ${token}`,
      }
    )
    // console.log("INSTRUCTOR COURSES API RESPONSE............", response)
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || "Could not fetch instructor courses")
    }

    result = response?.data?.data
  } catch (error) {
    // console.log("INSTRUCTOR COURSES API ERROR............", error)
    toast.error(getApiErrorMessage(error, "Could not fetch instructor courses."))
  }
  toast.dismiss(toastId)
  return result
}

// delete a course
export const deleteCourse = async (data, token) => {
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector("DELETE", DELETE_COURSE_API, data, {
      Authorization: `Bearer ${token}`
    })
    // console.log("DELETE COURSE API RESPONSE............", response)
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || "Could not delete course")
    }
    toast.success("Course Deleted")
  } catch (error) {
    // console.log("DELETE COURSE API ERROR............", error)
    toast.error(getApiErrorMessage(error, "Could not delete course."))
  }
  toast.dismiss(toastId)
}

// get full details of a course
export const getFullDetailsOfCourse = async (courseId, token) => {
  const toastId = toast.loading("Loading...")
  //   dispatch(setLoading(true));
  let result = null
  try {
    const response = await apiConnector(
      "POST",
      GET_FULL_COURSE_DETAILS_AUTHENTICATED,
      {
        courseId,
      },
      {
        Authorization: `Bearer ${token}`,
      }
    )
    // console.log("COURSE_FULL_DETAILS_API API RESPONSE............", response)

    if (!response.data.success) {
      throw new Error(response.data.message)
    }
    result = response?.data?.data
  } catch (error) {
    // console.log("COURSE_FULL_DETAILS_API API ERROR............", error)
    result = error?.response?.data
    toast.error(getApiErrorMessage(error, "Could not load course details."))
  }
  toast.dismiss(toastId)
  //   dispatch(setLoading(false));
  return result
}

// mark a lecture as complete
export const markLectureAsComplete = async (data, token) => {
  let result = null
  // console.log("mark complete data", data)
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector("POST", LECTURE_COMPLETION_API, data, {
      Authorization: `Bearer ${token}`,
    })

if (!response.data.success) {
  throw new Error(response?.data?.message || response?.data?.error || "Could not mark lecture as complete")
}
toast.success("Lecture Completed")
result = true
  } catch (error) {
  // console.log("MARK_LECTURE_AS_COMPLETE_API API ERROR............", error)
  toast.error(getApiErrorMessage(error, "Could not mark lecture as complete."))
  result = false
}
toast.dismiss(toastId)
return result
}

// create category
export const createCategory = async (data, token) => {
  let result = null;
  const toastId = toast.loading("Loading...");
  try {
    const response = await apiConnector("POST", CREATE_CATEGORY_API, data, { Authorization: `Bearer ${token}` });
    // console.log("CREATE CATEGORY API RESPONSE", response);
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || response?.data?.error || "Could not create category");
    }
    toast.success("Category Created");
    result = response?.data?.data;
  } catch (error) {
    // console.log("CREATE_CATEGORY_API ERROR .......... ", error);
    toast.error(getApiErrorMessage(error, "Could not create category."));
    result = false;
  }
  toast.dismiss(toastId);
  return result;
}

// update category
export const updateCategory = async (data, token) => {
  let result = null;
  const toastId = toast.loading("Loading...");
  try {
    const response = await apiConnector("PUT", UPDATE_CATEGORY_API, data, { Authorization: `Bearer ${token}` });
    // console.log("UPDATE CATEGORY API RESPONSE", response);
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || response?.data?.error || "Could not update category");
    }
    toast.success("Category Updated");
    result = response?.data?.data;
  } catch (error) {
    // console.log("UPDATE_CATEGORY_API ERROR .......... ", error);
    toast.error(getApiErrorMessage(error, "Could not update category."));
    result = false;
  }
  toast.dismiss(toastId);
  return result;
}

// delete category
export const deleteCategory = async (data, token) => {
  let result = null;
  const toastId = toast.loading("Loading...");
  try {
    const response = await apiConnector("DELETE", DELETE_CATEGORY_API, data, { Authorization: `Bearer ${token}` });
    // console.log("DELETE CATEGORY API RESPONSE", response);
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || response?.data?.error || "Could not delete category");
    }
    toast.success("Category Deleted");
    result = response?.data?.data;
  } catch (error) {
    // console.log("DELETE_CATEGORY_API ERROR .......... ", error);
    toast.error(getApiErrorMessage(error, "Could not delete category."));
    result = false;
  }
  toast.dismiss(toastId);
  return result;
}

// get all categories
export const getAllCategories = async () => {
  let result = null;
  const toastId = toast.loading("Loading...");
  try {
    const response = await apiConnector("GET", GET_ALL_CATEGORIES_API, null, null);
    // console.log("GET ALL CATEGORIES API RESPONSE", response);
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || response?.data?.error || "Could not fetch categories");
    }
    result = response?.data?.data;
  } catch (error) {
    // console.log("GET_ALL_CATEGORIES_API ERROR .......... ", error);
    toast.error(getApiErrorMessage(error, "Could not fetch categories."));
    result = false;
  }
  toast.dismiss(toastId);
  return result;
}