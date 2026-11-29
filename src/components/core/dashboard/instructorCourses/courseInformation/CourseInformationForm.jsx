import { useEffect } from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addCourseDetails, editCourseDetails, fetchCourseCategories } from "../../../../../services/operations/courseDetailsAPI";
import { HiOutlineCurrencyRupee } from "react-icons/hi";
import CustomTagComponent from "./CustomTagComponent";
import Upload from "../Upload";
import RequirementsField from "./RequirementsField";
import { setCourse, setStep } from "../../../../../slice/courseSlice";
import IconBtn from "../../../../common/IconBtn";
import { MdNavigateNext } from "react-icons/md";
import toast from "react-hot-toast";
import { COURSE_STATUS } from "../../../../../utils/constants.js";

const CourseInformationForm = () => {
    const { token } = useSelector((state) => state.auth);
    const { register, handleSubmit, setValue, getValues, formState: { errors } } = useForm();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { course, editCourse, } = useSelector((state) => state.course);
    const [loading, setLoading] = useState(false);
    const [courseCategories, setCourseCategories] = useState([]);

    const getCategories = async () => {
        setLoading(true);
        const categories = await fetchCourseCategories();
        if (categories.length > 0) {
            setCourseCategories(categories);
        }
        setLoading(false);
    }

    useEffect(() => {

        if (editCourse) {
            setValue("courseTitle", course.courseName);
            setValue("courseDescription", course.courseDescription);
            setValue("coursePrice", course.price);
            setValue("courseTags", course.tag || []);
            setValue("courseBenefits", course.whatYouWillLearn)
            setValue("courseCategory", course.category?._id || course.category);
            setValue("courseRequirements", course.instructions || []);
        }

        getCategories();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const isFormUpdated = (data) => {
        const categoryId = course.category?._id || course.category;
        const tagsChanged = JSON.stringify(data.courseTags || []) !==
            JSON.stringify(course.tag || []);
        const requirementsChanged = JSON.stringify(data.courseRequirements || []) !==
            JSON.stringify(course.instructions || []);

        return data.courseTitle !== course.courseName ||
            data.courseDescription !== course.courseDescription ||
            Number(data.coursePrice) !== Number(course.price) ||
            tagsChanged ||
            data.courseBenefits !== course.whatYouWillLearn ||
            data.courseCategory !== categoryId ||
            requirementsChanged ||
            data.courseThumbnail instanceof File;
    }


    //   handle next button click
    const onSubmitHandler = async (data) => {
        if (editCourse) {
            if (isFormUpdated(data)) {
                const formData = new FormData()
                formData.append("courseId", course._id)
                formData.append("courseName", data.courseTitle)
                formData.append("courseDescription", data.courseDescription)
                formData.append("price", data.coursePrice)
                formData.append("tag", JSON.stringify(data.courseTags || []))
                formData.append("whatYouWillLearn", data.courseBenefits)
                formData.append("category", data.courseCategory)
                formData.append("instructions", JSON.stringify(data.courseRequirements || []))
                if (data.courseThumbnail instanceof File) {
                    formData.append("thumbnailImage", data.courseThumbnail)
                }
                setLoading(true)
                const result = await editCourseDetails(formData, token)
                setLoading(false)
                if (result) {
                    dispatch(setStep(2))
                    dispatch(setCourse(result))
                }
            } else {
                toast.error("No changes made to the form")
            }
            return
        }

        const formData = new FormData()
        formData.append("courseName", data.courseTitle)
        formData.append("courseDescription", data.courseDescription)
        formData.append("price", data.coursePrice)
        formData.append("tag", JSON.stringify(data.courseTags))
        formData.append("whatYouWillLearn", data.courseBenefits)
        formData.append("category", data.courseCategory)
        formData.append("status", COURSE_STATUS.DRAFT)
        formData.append("instructions", JSON.stringify(data.courseRequirements))
        formData.append("thumbnailImage", data.courseThumbnail)
        setLoading(true)
        const result = await addCourseDetails(formData, token)
        if (result) {
            dispatch(setStep(2))
            dispatch(setCourse(result))
        }
        setLoading(false)
    }

    return (
        <form onSubmit={handleSubmit(onSubmitHandler)} className="space-y-8 rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-6">
            {/* course title */}
            <div className="flex flex-col space-y-2">
                <label className="text-sm text-richblack-5" htmlFor="courseTitle">Course Title <sup className="text-pink-200">*</sup></label>
                <input id="courseTitle" placeholder="Enter Course Title" {...register("courseTitle", { required: true })} className="form-style w-full" />
            </div>
            {
                errors.courseTitle && (<span className="ml-2 text-xs tracking-wide text-pink-200">Course title is required</span>)
            }

            {/* course description */}
            <div className="flex flex-col space-y-2">
                <label className="text-sm text-richblack-5" htmlFor="courseDescription">Course Description <sup className="text-pink-200">*</sup></label>
                <textarea name="courseDescription" id="courseDescription" placeholder="Enter Description" {...register("courseDescription", { required: true })} className="form-style resize-x-none min-h-[130px] w-full"></textarea>
                {
                    errors.courseDescription && (<span className="ml-2 text-xs tracking-wide text-pink-200">Course Description is required</span>)
                }
            </div>

            {/* course price */}
            <div className="flex flex-col space-y-2">
                <label className="text-sm text-richblack-5" htmlFor="coursePrice">Course Price <sup className="text-pink-200">*</sup></label>
                <div className="relative">
                    <input type="text" id="coursePrice" name="coursePrice" placeholder="Enter course price" {...register("coursePrice", { required: true, valueAsNumber: true, pattern: { value: /^(0|[1-9]\d*)(\.\d+)?$/, message: "Please enter a valid price" } })} className="form-style w-full !pl-12" />
                    <HiOutlineCurrencyRupee className="absolute left-3 top-1/2 inline-block -translate-y-1/2 text-2xl text-richblack-400" />
                </div>
                {
                    errors.coursePrice && (<span className="ml-2 text-xs tracking-wide text-pink-200">Course Price is required</span>)
                }
            </div>

            {/* course category */}
            <div className="flex flex-col space-y-2">
                <label className="text-sm text-richblack-5" htmlFor="courseCategory">Course Category <sup className="text-pink-200">*</sup></label>
                <select name="courseCategory" id="courseCategory" defaultValue="" {...register("courseCategory", { required: true })} className="form-style w-full">
                    <option value="" disabled>Choose a category</option>
                    {
                        !loading && courseCategories.map((category, index) => (
                            <option key={index} value={category?._id}>{category?.name}</option>
                        ))
                    }
                </select>
                {
                    errors.courseCategory && (<span className="ml-2 text-xs tracking-wide text-pink-200">Course Category is required</span>)
                }
            </div>

            {/* course tags */}
            <CustomTagComponent label="Tags" name="courseTags" placeholder="Enter tags and press enter" register={register} errors={errors} setValue={setValue} getValues={getValues} />

            {/* Upload thumbnail image */}
            <Upload name="courseThumbnail" register={register} setValue={setValue} errors={errors} editData={editCourse ? course?.thumbnail : null} />

            {/* Benefits of the course */}
            <div className="flex flex-col space-y-2">
                <label className="text-sm text-richblack-5" htmlFor="courseBenefits">Benefits of the course <sup className="text-pink-200">*</sup></label>
                <textarea name="courseBenefits" id="courseBenefits" placeholder="Enter benefits of the course" {...register('courseBenefits', { required: true })} className="form-style resize-x-none min-h-[130px] w-full"></textarea>
                {
                    errors.courseBenefits && (<span className="ml-2 text-xs tracking-wide text-pink-200">Benefits of the course is required</span>)
                }
            </div>

            {/* requirements of the course */}
            <RequirementsField name="courseRequirements" label="Requirements/Instructions" register={register} setValue={setValue} errors={errors} getValues={getValues} />

            {/* next button */}
            <div className="flex justify-end gap-x-2">
                {
                    editCourse && (
                        <button type="button" disabled = {loading} onClick={() => dispatch(setStep(2))} className={`flex cursor-pointer items-center gap-x-2 rounded-md bg-richblack-300 py-[8px] px-[20px] font-semibold text-xl text-richblack-900`}>Continue Without Saving</button>
                    )
                }
                <IconBtn disabled={loading} text={!editCourse ? "Next" : "Save Changes"} 
                ><MdNavigateNext /></IconBtn>
            </div>
        </form>
    )
}
export default CourseInformationForm;