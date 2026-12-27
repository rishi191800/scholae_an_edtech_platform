import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { updateProfile } from "../../../../services/operations/SettingsAPI";
import IconBtn from "../../../common/IconBtn";
import { formattedDate } from "../../../../utils/dateFormatter";
import { useState } from "react";

const genders = ["Male", "Female", "Non-Binary", "Prefer not to say", "Other"]

const EditProfile = () => {

    const { token } = useSelector((state) => state.auth);
    const { user } = useSelector((state) => state.profile);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [formattedDOB, setFormattedDOB] = useState("");
    setTimeout(() => {
        const dummyDateOfBirth = user?.additionalDetails?.dateOfBirth?.split('.') || "";
        const date = dummyDateOfBirth != "" && dummyDateOfBirth[0];
        const month = dummyDateOfBirth != "" && dummyDateOfBirth[1];
        const year = dummyDateOfBirth != "" && dummyDateOfBirth[2];
        const finalFormattedDOB = dummyDateOfBirth != "" ? `${month}/${date}/${year}` : "";
        setFormattedDOB(finalFormattedDOB);
    }, [1000])

    const submitProfileUpdateForm = async (data) => {
        try {
            dispatch(updateProfile(token, data));
        } catch (error) {
            console.log("ERROR MESSAGE - ", error.message);
        }
    }

    return (
        <>
            <form onSubmit={handleSubmit(submitProfileUpdateForm)}>
                {/* Profile Info */}
                <div className="my-10 flex flex-col gap-y-6 rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-8 px-12">
                    <h2 className="text-lg font-semibold text-richblack-5">Profile Information</h2>
                    <div className="flex flex-col gap-5 lg:flex-row">
                        <div className="flex flex-col gap-2 lg:w-[48%]">
                            <label htmlFor="firstName" className="lable-style">First Name</label>
                            <input type="text" name="firstName" id="firstName" placeholder="Enter first name" className="form-style" {...register("firstName", { required: true })} defaultValue={user?.firstName} />
                            {errors.firstName && (
                                <span className="-mt-1 text-[12px] text-yellow-100">Please enter your first name.</span>
                            )}
                        </div>
                        <div className="flex flex-col gap-2 lg:w-[48%]">
                            <label htmlFor="lastName" className="lable-style">Last Name</label>
                            <input type="text" name="lastName" id="lastName" placeholder="Enter first name" className="form-style" {...register("lastName", { required: true })} defaultValue={user?.lastName} />

                            {errors.lastName && (
                                <span className="-mt-1 text-[12px] text-yellow-100">Please enter your last name.</span>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-col gap-5 lg:flex-row">
                        <div className="flex flex-col gap-2 lg:w-[48%]">
                            <label htmlFor="dateOfBirth" className="lable-style">Date of Birth</label>
                            {
                                formattedDOB !== "" ? (<input type="text" name="dateOfBirth" id="dateOfBirth" className="form-style" defaultValue={formattedDate(user?.additionalDetails?.dateOfBirth) === "Invalid Date" ? formattedDOB : formattedDate(user?.additionalDetails?.dateOfBirth)} />) :
                                    (
                                        <input type="date" name="dateOfBirth" id="dateOfBirth" className="form-style" {...register('dateOfBirth', { required: { value: true, message: "Please enter your date of birth" }, max: { value: new Date().toISOString().split("T")[0], message: "Date of birth cannot be in the future" } })} defaultValue={formattedDate(user?.additionalDetails?.dateOfBirth) === "Invalid Date" ? formattedDOB : formattedDate(user?.additionalDetails?.dateOfBirth)} />
                                    )
                            }

                            {errors.dateOfBirth && (<span className="-mt-1 text-[12px] text-yellow-100">{errors.dateOfBirth.message}</span>)}
                        </div>
                        <div className="flex flex-col gap-2 lg:w-[48%]">
                            <label htmlFor="gender" className="lable-style">Gender</label>
                            <select type="text" name="gender" id="gender" className="form-style" {...register("gender", { required: true })} defaultValue={user?.additionalDetails?.gender}>
                                {genders.map((data, index) => (
                                    <option key={index} value={data}>{data}</option>
                                ))}
                            </select>
                            {errors.gender && (
                                <span className="-mt-1 text-[12px] text-yellow-100">Please enter your Date of Birth.</span>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-col gap-5 lg:flex-row">
                        <div className="flex flex-col gap-2 lg:w-[48%]">
                            <label htmlFor="phoneNumber" className="lable-style">
                                Phone Number
                            </label>
                            <input
                                type="tel"
                                name="phoneNumber"
                                id="phoneNumber"
                                placeholder="Enter Phone Number"
                                className="form-style"
                                {...register("phoneNumber", {
                                    required: {
                                        value: true,
                                        message: "Please enter your Phone Number.",
                                    },
                                    maxLength: { value: 12, message: "Invalid Contact Number" },
                                    minLength: { value: 10, message: "Invalid Contact Number" },
                                })}
                                defaultValue={user?.additionalDetails?.phoneNumber}
                            />
                            {errors.contactNumber && (
                                <span className="-mt-1 text-[12px] text-yellow-100">
                                    {errors.contactNumber.message}
                                </span>
                            )}
                        </div>
                        <div className="flex flex-col gap-2 lg:w-[48%]">
                            <label htmlFor="about" className="lable-style">About</label>
                            <input type="text" name="about" id="about" placeholder="Enter Bio Details" className="form-style" {...register("about", { required: true })} defaultValue={user?.additionalDetails?.about} />
                            {errors.about && (
                                <span className="-mt-1 text-[12px] text-yellow-100"> Please enter your About.</span>
                            )}
                        </div>
                    </div>

                </div>

                <div className="flex justify-end gap-2">
                    <button onClick={() => { navigate("/dashboard/my-profile") }} className="cursor-pointer rounded-md bg-richblack-700 py-2 px-5 font-semibold text-richblack-50">Cancel</button>
                    <IconBtn type="submit" text="Save Changes" />
                </div>
            </form>
        </>
    )
};

export default EditProfile; 