import { Folder, PencilIcon, Plus, Trash2 } from "lucide-react"
import { useEffect, useState } from "react"
import { deleteCategory, fetchCourseCategories } from "../../../services/operations/courseDetailsAPI";
import CategoryForm from "../../common/CategoryForm";
import { useSelector } from "react-redux";

const ManageCategories = () => {

    const [categoryData, setCategoryData] = useState([]);
    const [createCategoryFlag, setCreateCategoryFlag] = useState(false);
    const [updateCategoryFlag, setUpdateCategoryFlag] = useState(false);
    const [categoryId, setCategoryId] = useState(null);
    const {token} = useSelector((state) => state.auth);

    const handleCategoryFlag = (categoryId = null) => {
        if(categoryId){
            setUpdateCategoryFlag(true);
            setCategoryId(categoryId);
        }
        else{
            setCreateCategoryFlag(true);
        }
    }

    const handleDeleteCategory = async (categoryId) => {
        // console.log("category id in handle delete category is ", {categoryId})
        try {
            const response = await deleteCategory({categoryId}, token);
            console.log("delete response ", response)
            if(response){
                setCategoryData(response);
            }
        } catch (error) {
            console.log("Error in deleting category", error);
        }
    }

    useEffect(() => {
        const fetchCategoryData = async () => {
            const response = await fetchCourseCategories();
            console.log("Printing category data ", response);
            setCategoryData(response);
        }
        fetchCategoryData();
    }, [categoryId, updateCategoryFlag, createCategoryFlag]);

    return (
        createCategoryFlag || updateCategoryFlag ? (
            <div className="inset-0 top-0 right-0 bottom-0 left-0 bg-transparent w-full h-[calc(100vh-10rem)] flex items-center justify-center backdrop-blur-sm">
                <CategoryForm createCategoryFlag = {createCategoryFlag} setCreateCategoryFlag={setCreateCategoryFlag} updateCategoryFlag = {updateCategoryFlag} setUpdateCategoryFlag={setUpdateCategoryFlag} categoryId = {categoryId}  />
            </div>
        ) :
            (
                <div className="text-richblack-5">
                    {/* top section */}
                    <section className="flex items-center justify-between">
                        {/* first part */}
                        <div>
                            <h2 className="text-3xl font-bold">Manage Categories</h2>
                            <p className="text-sm text-richblack-300 mt-1">Create, update, and organize StudyNotion course catalog categories.</p>
                        </div>

                        {/* second part */}
                        <div onClick={() => handleCategoryFlag()} className="bg-yellow-50 text-richblack-900 px-3 py-2 w-fit rounded-lg text-sm font-medium hover:bg-yellow-25 transition-colors duration-200">
                            <button className="flex items-center justify-center gap-x-1 cursor-pointer"> <Plus size={20} /> Add Category</button>
                        </div>
                    </section>

                    {/* section 2 category section */}
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5 mt-8">
                        {
                            categoryData?.length ? (
                                categoryData?.map((category) => (
                                    <div key={category._id} className="text-richblack-5 p-8 bg-richblack-800 rounded-2xl">
                                        <div className="flex flex-col gap-y-4 border-b border-richblack-700">
                                            {/* folder and no of courses */}
                                            <div className="flex items-center justify-between">
                                                {/* folder section */}
                                                <div className="text-yellow-50 bg-yellow-50/10 flex items-center justify-center w-fit p-3 rounded-xl">
                                                    <Folder size={25} />
                                                </div>
                                                {/* no of courses section */}
                                                <p className="text-richblack-200 bg-richblack-900 p-1 px-2 rounded-xl text-sm">{category?.courses?.length} {`Courses`}</p>
                                            </div>
                                            {/* heading para div */}
                                            <div className="flex flex-col gap-y-1 pb-5">
                                                <p className="text-lg font-bold">{category?.name}</p>
                                                <p className="text-sm text-richblack-300">{category?.description}</p>
                                            </div>
                                        </div>
                                        {/* button div */}
                                        <div className="flex items-center justify-end gap-3 mt-5">
                                            <button onClick={() => handleCategoryFlag(category?._id)} className="cursor-pointer"><p className="flex items-center justify-center gap-2 bg-richblack-700 hover:bg-richblack-600 transition-all duration-200 py-2 px-4 rounded-md text-sm"><PencilIcon size={15} /> Edit</p></button>
                                            <button onClick={() => handleDeleteCategory(category?._id)} className="cursor-pointer"><p className="flex items-center justify-center gap-2 bg-pink-200/10 hover:bg-pink-200 hover:text-richblack-900 text-pink-200 transition-all duration-200 py-2 px-4 rounded-md text-sm"> <Trash2 size={15} /> Delete</p></button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="flex flex-col items-center justify-center mt-5">
                                    <p className="text-2xl">No Categories Found</p>
                                    <p className="text-richblack-300">Please add a category</p>
                                </div>
                            )
                        }
                    </section>
                </div>
            )
    )
}

export default ManageCategories