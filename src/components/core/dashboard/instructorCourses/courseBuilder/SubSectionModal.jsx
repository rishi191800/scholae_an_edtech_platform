import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import {createSubSection,updateSubSection} from "../../../../../services/operations/courseDetailsAPI";
import { setCourse } from "../../../../../slice/courseSlice";
import { RxCross2 } from "react-icons/rx";
import Upload from "../Upload";
import IconBtn from "../../../../common/IconBtn";

const SubSectionModal = ({
  modalData,
  setModalData,
  add = false,
  view = false,
  edit = false,
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    getValues,
  } = useForm();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const { course } = useSelector((state) => state.course);
  const { token } = useSelector((state) => state.auth);

  const isFormUpdated = () => {
    const currentValues = getValues();
    if (
      currentValues.title !== modalData.title ||
      currentValues.description !== modalData.description ||
      currentValues.video !== modalData.video
    ) {
      return true;
    } else {
      return false;
    }
  };

  const handleEditSubSection = async () => {
    setLoading(true);
    const currentValues = getValues();
    const formData = new FormData();
    formData.append("sectionId", modalData.sectionId);
    formData.append("subSectionId", modalData._id);
    if (currentValues.title !== modalData.title) {
      formData.append("title", currentValues.title);
    }
    if (currentValues.description !== modalData.description) {
      formData.append("description", currentValues.description);
    }
    if (currentValues.video !== modalData.video) {
      formData.append("video", currentValues.video);
    }

    console.log("The value of formData is ", formData);
    const result = await updateSubSection(formData, token);
    if (result) {
      // update the structure of course VVI
      const updatedCourseContent = course.courseContent.map((section) =>
        section._id === modalData.sectionId ? result : section,
      );
      const updatedCourse = { ...course, courseContent: updatedCourseContent };
      dispatch(setCourse(updatedCourse));
    }
    setModalData(null);
    setLoading(false);
  };

  const onSubmitHandler = async (data) => {
    if (view) {
      return;
    }

    if (edit) {
      if (!isFormUpdated()) {
        toast.error("No changes made to the form");
      } else {
        handleEditSubSection();
      }
      return;
    }
    const formData = new FormData();
    formData.append("sectionId", modalData);
    formData.append("title", data.title);
    formData.append("description", data.description);
    formData.append("video", data.video);
    // console.log("Form data and data is", formData, data);
    // console.log("Value of section id is ", modalData);
    // console.log("value of title is ", data.title);
    // console.log("value of description is ", data.description);
    // console.log("value of video is ", data.video);
    setLoading(true);
    const result = await createSubSection(formData, token);
    console.log("Value of result after creating sub section is ", result);
    if (result) {
      // update the structure of the course VVI
      const updatedCourseContent = course.courseContent.map((section) =>
        section._id === modalData ? result : section,
      );
      const updatedCourse = { ...course, courseContent: updatedCourseContent };
      dispatch(setCourse(updatedCourse));
    }
    setModalData(null);
    setLoading(false);
  };

  useEffect(() => {
    if (view || edit) {
      setValue("title", modalData.title);
      setValue("description", modalData.description);
      setValue("video", modalData.video);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
        return (
            <div className="w-full min-h-[calc(100vh-10rem)] flex items-center justify-center">
                <div className="w-16 h-16 border-4 border-richblack-500 border-t-yellow-50 rounded-full animate-spin"></div>
            </div>
        );
    }

  return (
    <div className="fixed inset-0 z-[1000] !mt-0 grid h-screen w-screen place-items-center overflow-auto bg-opacity-10 backdrop-blur-sm">
      <div className="my-10 w-11/12 max-w-[700px] rounded-lg border border-richblack-400 bg-richblack-800">
        {/* Modal Header */}
        <div className="flex items-center justify-between rounded-t-lg bg-richblack-700 p-5">
          <p className="text-xl font-semibold text-richblack-5">
            {view && "Viewing"} {add && "Adding"} {edit && "Editing"} Lecture
          </p>
          <button onClick={() => (!loading ? setModalData(null) : {})}>
            <RxCross2 className="text-2xl text-richblack-5 cursor-pointer" />
          </button>
        </div>
        {/* modal form */}
        <form
          onSubmit={handleSubmit(onSubmitHandler)}
          className="space-y-8 px-8 py-10"
        >
          {/* lecture video upload */}
          <Upload
            name="video"
            label="Lecture Video"
            register={register}
            setValue={setValue}
            video={true}
            errors={errors}
            viewData={view ? modalData.video : null}
            editData={edit ? modalData.video : null}
          />
          {/* lecture title */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm text-richblack-5" htmlFor="title">
              Lecture Title {!view && <sup className="text-pink-200">*</sup>}
            </label>
            <input
              disabled={view || loading}
              id="title"
              placeholder="Enter Lecture Title"
              {...register("title", { required: true })}
              className="form-style w-full"
            />
            {errors.title && (
              <span className="ml-2 text-xs tracking-wide text-pink-200">
                Lecture title is required
              </span>
            )}
          </div>
          {/* lecture description */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm text-richblack-5" htmlFor="description">
              Lecture Description{" "}
              {!view && <sup className="text-pink-200">*</sup>}
            </label>
            <textarea
              disabled={view || loading}
              id="description"
              placeholder="Enter Lecture Description"
              {...register("description", { required: true })}
              className="form-style w-full"
            />
            {errors.description && (
              <span className="ml-2 text-xs tracking-wide text-pink-200">
                Lecture description is required
              </span>
            )}
          </div>
          {!view && (
            <div className="flex justify-end">
              <IconBtn
                disabled={loading}
                text={loading ? "Loading.." : edit ? "Save Changes" : "Save"}
              />
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default SubSectionModal;
