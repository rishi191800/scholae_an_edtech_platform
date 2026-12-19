import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import RenderSteps from "../instructorCourses/RenderSteps";
import { setCourse, setEditCourse } from "../../../../slice/courseSlice";
import { getFullDetailsOfCourse } from "../../../../services/operations/courseDetailsAPI";


const EditCourse = () => {
    const dispatch = useDispatch();
    const {courseId} = useParams();
    const {course} = useSelector((state) => state.course);
    const {token} = useSelector((state) => state.auth);
    const [loading, setLoading] = useState(false);


    useEffect(() => {
        ;(async () => {
          setLoading(true)
          const result = await getFullDetailsOfCourse(courseId, token)
          if (result?.courseDetails) {
            dispatch(setEditCourse(true))
            dispatch(setCourse(result?.courseDetails))
          }
          setLoading(false)
        })()
        // eslint-disable-next-line react-hooks/exhaustive-deps
      }, [])

    if (loading) {
        return (
            <div className="w-full min-h-[calc(100vh-10rem)] flex items-center justify-center">
                <div className="w-16 h-16 border-4 border-richblack-500 border-t-yellow-50 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="mb-14 text-3xl font-medium text-richblack-5">
            <h1>Edit Course</h1>
            <div className="mx-auto max-w-[600px]">
                {
                    course ? (<RenderSteps/>) : (<p className="mt-14 text-center text-3xl font-semibold text-richblack-100">Course Not Found</p>)
                }
            </div>
        </div>
    )
}

export default EditCourse;