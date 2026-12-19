import { X } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { createCategory, updateCategory } from '../../services/operations/courseDetailsAPI'
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const CategoryForm = ({ createCategoryFlag, setCreateCategoryFlag, updateCategoryFlag, setUpdateCategoryFlag, categoryId }) => {

    const { token } = useSelector((state) => state.auth);
    const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: { name: "", description: "" } });
    const navigate = useNavigate();

    const onSubmitHandler = async (data) => {
        console.log("Category data ", data);
        let response = null;
        if (createCategoryFlag) {
            response = await createCategory(data, token);
        }
        else {
            response = await updateCategory({ ...data, categoryId: categoryId }, token);
        }
        console.log("Response after creation/update: ", response);
        if (response) {
            if (createCategoryFlag) {
                setCreateCategoryFlag(false);
            }
            else {
                setUpdateCategoryFlag(false);
            }
        }
        navigate('/panel/admin/manageCategories');
    }

    console.log("Value of updateCategoryFlag: ", updateCategoryFlag);
    console.log("Value of createCategoryFlag: ", createCategoryFlag);

    return (
        createCategoryFlag ? (
            <div className="text-richblack-5 bg-richblack-800 p-5 w-fit md:w-[30vw] rounded-xl flex flex-col gap-y-5">
                {/* first part */}
                <div className="flex items-center justify-between">
                    <p className="text-lg font-semibold">Add New Category</p>
                    <button className="cursor-pointer" onClick={() => setCreateCategoryFlag(false)}><X size={20} /></button>
                </div>
                {/* form section */}
                <form className="flex flex-col gap-y-5" onSubmit={handleSubmit(onSubmitHandler)}>
                    <div className="flex flex-col gap-y-2">
                        <label htmlFor="categoryName" className="text-[14px] text-richblack-200 leading-[22px] font-medium">Category Name <sup className="text-pink-200">*</sup></label>
                        <input type="text" id="categoryName" placeholder="e.g. Cybersecurity" className="rounded-lg bg-richblack-900 p-3 text-[16px] leading-[24px] text-richblack-5 shadow-[0_1px_0_0] shadow-white/50 placeholder:text-richblack-400 outline-1 outline-richblack-400 focus:outline-yellow-50" {...register("name", { required: "Category name is required" })} />
                        {
                            errors.name && (
                                <p className="text-pink-200 text-sm">{errors.name.message}</p>
                            )
                        }
                    </div>
                    <div className="flex flex-col gap-y-2">
                        <label htmlFor="description" className="text-[14px] text-richblack-200 leading-[22px] font-medium">Description <sup className="text-pink-200">*</sup></label>
                        <textarea rows="6" cols="40" id="description" placeholder="Brief description of the course in this category..." className="rounded-lg bg-richblack-900 p-3 text-[16px] leading-[24px] text-richblack-5 shadow-[0_1px_0_0] shadow-white/50 placeholder:text-richblack-400 outline-1 outline-richblack-400 focus:outline-yellow-50" {...register("description", { required: "Categgory description is required" })} />
                        {
                            errors.description && (
                                <p className="text-pink-200 text-sm">{errors.description.message}</p>
                            )
                        }
                    </div>
                    {/* button section */}
                    <div className="flex justify-end items-center gap-x-3">
                        <button className="text-richblack-100 font-medium py-2 px-3 bg-richblack-700 rounded-lg cursor-pointer" onClick={() => setCreateCategoryFlag(false)}>Cancel</button>
                        <button type="submit" className="text-richblack-900 font-medium py-2 px-3 bg-yellow-50 rounded-lg cursor-pointer">Create Category</button>
                    </div>
                </form>
            </div>
        ) :
            (
                updateCategoryFlag ? (
                    <div className="text-richblack-5 bg-richblack-800 p-5 w-fit md:w-[30vw] rounded-xl flex flex-col gap-y-5">
                        {/* first part */}
                        <div className="flex items-center justify-between">
                            <p className="text-lg font-semibold">Update Category</p>
                            <button className="cursor-pointer" onClick={() => setUpdateCategoryFlag(false)}><X size={20} /></button>
                        </div>
                        {/* form section */}
                        <form className="flex flex-col gap-y-5" onSubmit={handleSubmit(onSubmitHandler)}>
                            <div className="flex flex-col gap-y-2">
                                <label htmlFor="categoryName" className="text-[14px] text-richblack-200 leading-[22px] font-medium">Category Name <sup className="text-pink-200">*</sup></label>
                                <input type="text" id="categoryName" placeholder="e.g. Cybersecurity" className="rounded-lg bg-richblack-900 p-3 text-[16px] leading-[24px] text-richblack-5 shadow-[0_1px_0_0] shadow-white/50 placeholder:text-richblack-400 outline-1 outline-richblack-400 focus:outline-yellow-50" {...register("name", { required: "Category name is required" })} />
                                {
                                    errors.name && (
                                        <p className="text-pink-200 text-sm">{errors.name.message}</p>
                                    )
                                }
                            </div>
                            <div className="flex flex-col gap-y-2">
                                <label htmlFor="description" className="text-[14px] text-richblack-200 leading-[22px] font-medium">Description <sup className="text-pink-200">*</sup></label>
                                <textarea rows="6" cols="40" id="description" placeholder="Brief description of the course in this category..." className="rounded-lg bg-richblack-900 p-3 text-[16px] leading-[24px] text-richblack-5 shadow-[0_1px_0_0] shadow-white/50 placeholder:text-richblack-400 outline-1 outline-richblack-400 focus:outline-yellow-50" {...register("description", { required: "Categgory description is required" })} />
                                {
                                    errors.description && (
                                        <p className="text-pink-200 text-sm">{errors.description.message}</p>
                                    )
                                }
                            </div>
                            {/* button section */}
                            <div className="flex justify-end items-center gap-x-3">
                                <button className="text-richblack-100 font-medium py-2 px-3 bg-richblack-700 rounded-lg cursor-pointer" onClick={() => setUpdateCategoryFlag(false)}>Cancel</button>
                                <button type="submit" className="text-richblack-900 font-medium py-2 px-3 bg-yellow-50 rounded-lg cursor-pointer">Update Category</button>
                            </div>
                        </form>
                    </div>
                ) : 
                (
                    <p className="text-richblack-300 text-xl">Nothing to do here go back</p>
                )
            )
    )
}

export default CategoryForm;