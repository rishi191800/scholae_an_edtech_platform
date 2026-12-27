import { useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { changePassword } from "../../../../services/operations/SettingsAPI";
import { Eye, EyeClosed } from "lucide-react";
import IconBtn from "../../../Common/IconBtn";

const UpdatePassword = () => {

    const { token } = useSelector((state) => state.auth);
    const navigate = useNavigate();
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);
    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    const submitChangePassword = async (data) => {
        try {
            await changePassword(token, data);
            reset();
        } catch (error) {
            // console.log("Error Message ", error.message);
        }
    }

    return (
        <>
            <form onSubmit={handleSubmit(submitChangePassword)}>
                <div className="my-10 flex flex-col gap-y-6 rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-8 px-12">
                    <h2 className="text-lg font-semibold text-richblack-5">Password</h2>
                    <div className="flex flex-col gap-5 lg:flex-row">
                        <div className="relative flex flex-col gap-2 lg:w-[48%]">
                            <label htmlFor="currentPassword" className="lable-style">Current Password</label>
                            <input type={showCurrentPassword ? "text" : "password"} name="currentPassword" id="currentPassword" placeholder="Enter Current Password" className="form-style" {...register("currentPassword", { required: true })} />
                            <span onClick={() => setShowCurrentPassword((prev) => !prev)} className="absolute right-3 top-[38px] z-[10] cursor-pointer">
                                {showCurrentPassword ? (<Eye fontSize={24} fill="#AFB2BF" />) : (<EyeClosed fontSize={24} fill="#AFB2BF" />)}
                            </span> {errors.currentPassword && (
                                <span className="-mt-1 text-[12px] text-yellow-100">Please enter your Current Password.</span>
                            )}
                        </div>
                        <div className="relative flex flex-col gap-2 lg:w-[48%]">
                            <label htmlFor="newPassword" className="lable-style">New Password</label>
                            <input type={showNewPassword ? "text" : "password"} name="newPassword" id="newPassword" placeholder="Enter New Password" className="form-style" {...register("newPassword", { required: true })} />
                            <span onClick={() => setShowNewPassword((prev) => !prev)} className="absolute right-3 top-[38px] z-[10] cursor-pointer">
                                {showNewPassword ? (<Eye fontSize={24} fill="#AFB2BF" />
                                ) : (<EyeClosed fontSize={24} fill="#AFB2BF" />
                                )}
                            </span>
                            {errors.newPassword && (
                                <span className="-mt-1 text-[12px] text-yellow-100">Please enter your New Password.</span>
                            )}
                        </div>

                        <div className="relative flex flex-col gap-2 lg:w-[48%]">
                            <label htmlFor="confirmNewPassword" className="lable-style">Confirm New Password</label>
                            <input type={showConfirmNewPassword ? "text" : "password"} name="confirmNewPassword" id="confirmNewPassword" placeholder="Enter Confirm New Password" className="form-style" {...register("confirmNewPassword", { required: true })} />
                            <span onClick={() => setShowConfirmNewPassword((prev) => !prev)} className="absolute right-3 top-[38px] z-[10] cursor-pointer">
                                {showConfirmNewPassword ? (<Eye fontSize={24} fill="#AFB2BF" />
                                ) : (<EyeClosed fontSize={24} fill="#AFB2BF" />
                                )}
                            </span>
                            {errors.confirmNewPassword && (
                                <span className="-mt-1 text-[12px] text-yellow-100">Please enter your Confirm New Password.</span>
                            )}
                        </div>
                    </div>
                </div>
                <div className="flex justify-end gap-2">
                    <button onClick={() => { navigate("/dashboard/my-profile") }} className="cursor-pointer rounded-md bg-richblack-700 py-2 px-5 font-semibold text-richblack-50">Cancel</button>
                    <IconBtn type="submit" text="Update" />
                </div>
            </form>
        </>
    )
};

export default UpdatePassword;  