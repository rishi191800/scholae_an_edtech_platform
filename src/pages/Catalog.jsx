import CourseCard from "../components/core/catalog/CourseCard";
import CourseSlider from "../components/core/catalog/CourseSlider";
import Footer from "../components/common/Footer";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { apiConnector } from '../services/apiConnector';
import { categories } from '../services/apis';
import { getCatalogPageData } from "../services/operations/pageAndComponntDatas";

const Catalog = () => {

    const [loading, setLoading] = useState(false);
    const { catalogName } = useParams();
    const [active, setActive] = useState(1);
    const [catalogPageData, setCatalogPageData] = useState(null);
    const [categoryId, setCategoryId] = useState("");

    const getCategories = async () => {
        setLoading(true);
        const response = await apiConnector("GET", categories.CATEGORIES_API);
        // // console.log("response->", response)
        const categoryId = response?.data?.data?.filter((category) => category?.name?.split(" ")?.join("-")?.toLowerCase() === catalogName)[0]._id;
        // // console.log("categoryId->", categoryId)
        setCategoryId(categoryId);
        setLoading(false);
    }

    const getCategoryDetails = async () => {
        setLoading(true);
        try {
            const response = await getCatalogPageData(categoryId);
            // // console.log("response->", response)
            setCatalogPageData(response);
        } catch (error) {
            // console.log(error.message);
        }
        setLoading(false);
    }

    useEffect(() => {
        getCategories();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [catalogName])

    useEffect(() => {
        if (categoryId) {
            getCategoryDetails();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [categoryId])


    return (
        <div>
            {/* Hero Section */}
            <div className=" box-content bg-richblack-800 px-4">
                <div className="mx-auto flex min-h-[260px] max-w-maxContentTab flex-col justify-center gap-4 lg:max-w-maxContent">
                    <p className="text-sm text-richblack-300">{`Home / Catalog / `} <span className="text-yellow-25">{catalogPageData?.data?.categoryCourses?.name}</span></p>
                    <p className="text-3xl text-richblack-5">{catalogPageData?.data?.categoryCourses?.name}</p>
                    <p className="max-w-[870px] text-richblack-200">{catalogPageData?.data?.categoryCourses?.description}</p>
                </div>
            </div>
            {/* Section 1 */}
            <div className=" mx-auto box-content w-full max-w-maxContentTab px-4 py-12 lg:max-w-maxContent">
                <div className="section_heading">Courses to Get You Started</div>
                <div className="my-4 flex border-b border-b-richblack-600 text-sm">
                    <p className={`px-4 py-2 ${active === 1 ? "border-b border-b-yellow-25 text-yellow-25" : "text-richblack-50"} cursor-pointer`} onClick={() => setActive(1)}>Most Popular</p>
                    <p className={`px-4 py-2 ${active === 2 ? "border-b border-b-yellow-25 text-yellow-25" : "text-richblack-50"} cursor-pointer`} onClick={() => setActive(2)}>New</p>
                </div>
                <div>
                    <CourseSlider Courses={catalogPageData?.data?.categoryCourses?.courses} />
                </div>
            </div>
            {/* Section 2 */}
            <div className=" mx-auto box-content w-full max-w-maxContentTab px-4 py-12 lg:max-w-maxContent">
                <div className="section_heading">Top courses in {catalogPageData?.data?.differentCategory[0]?.name}</div>
                <div className="py-8">
                    <CourseSlider Courses={catalogPageData?.data?.differentCategory[1]?.courses} />
                </div>
            </div>
            {/* Section 3 */}
            <div className=" mx-auto box-content w-full max-w-maxContentTab px-4 py-12 lg:max-w-maxContent">
                <div className="section_heading">Frequently Bought</div>
                <div className="py-8">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                        {catalogPageData?.data?.topSellingCourses?.slice(0, 4).map((course, i) => (<CourseCard course={course} key={i} Height={"h-[400px]"} />))}
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Catalog;