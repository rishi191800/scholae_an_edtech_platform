import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import IconBtn from "../../../../common/IconBtn";
import { resetCourseState, setCourse, setStep } from "../../../../../slice/courseSlice";
import {COURSE_STATUS} from '../../../../../utils/constants';
import { publishCourse } from "../../../../../services/operations/courseDetailsAPI";
import { useNavigate } from "react-router-dom";

const PublishCourse = () => {
    const { register, handleSubmit, setValue, getValues } = useForm();
    const dispatch = useDispatch();
    const { token } = useSelector((state) => state.auth);
    const { course } = useSelector((state) => state.course);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();


    const goBack = () => {
        dispatch(setStep(2));
    }

    const goToCourses = () => {
        dispatch(resetCourseState());
        navigate("/dashboard/my-courses")
    }

    const handleCoursePublish = async() => {
        if((course?.status === COURSE_STATUS.PUBLISHED && getValues('public') === true) || (course?.status === COURSE_STATUS.DRAFT && getValues('public') === false)){
            goToCourses();
            return; // Does this line work - in my opinion it will not work. because of gotToCourses function navigate the path think about it  
        }
        const formData = new FormData();
        formData.append('courseId', course._id);
        const courseStatus = getValues('public') ? COURSE_STATUS.PUBLISHED : COURSE_STATUS.DRAFT;
        formData.append('status', courseStatus);
        setLoading(true);
        console.log(formData);
        const result = await publishCourse(formData, token);
        if(result){
            goToCourses();
        }
        setLoading(false);
        navigate("/dashboard/my-courses");
    }

    const onSubmitHandler = () => {
        handleCoursePublish();
    }

    useEffect(() => {
        if(course?.status === COURSE_STATUS.PUBLISHED){
            setValue('public', true);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    },[])

    return (
        <div className="rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-6">
            <p className="text-2xl font-semibold text-richblack-5">Publish Course</p>
            <form onSubmit={handleSubmit(onSubmitHandler)}>
                {/* Checkbox */}
                <div className="my-6 mb-8">
                    <label htmlFor="public" className="inline-flex items-center text-lg">
                        <input type="checkbox" id="public" {...register('public')} className="border-gray-300 h-4 w-4 rounded bg-richblack-500 text-richblack-400 focus:ring-2 focus:ring-richblack-5" />
                        <span className="ml-2 text-richblack-400">Make this course as public</span>
                    </label>
                </div>

                {/* Next and Previous buttons */}
                <div className="ml-auto flex max-w-max items-center gap-x-4">
                    <button disabled={loading} className="flex cursor-pointer items-center gap-x-2 rounded-md bg-richblack-300 py-[8px] px-[20px] font-semibold text-richblack-900" onClick={goBack}>Back</button>
                    <IconBtn disabled={loading} text="Save Changes" />
                </div>
            </form>
        </div>
    )
}
export default PublishCourse;