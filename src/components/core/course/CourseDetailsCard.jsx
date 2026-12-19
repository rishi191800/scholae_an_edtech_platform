import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ACCOUNT_TYPE } from "../../../utils/constants";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../slice/cartSlice";
import { BsFillCaretRightFill } from 'react-icons/bs'
import { FaShareSquare } from "react-icons/fa";
import copy from 'copy-to-clipboard';
import { isStudentEnrolled } from "../../../utils/enrollment";


const CourseDetailsCard = ({ course, setConfirmationModal, handleBuyCourse, handleAddToCart }) => {

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { user } = useSelector((state => state.profile));
    const { token } = useSelector((state) => state.auth);
    const { thumbnail: ThumbnailImage, price: CurrentPrice } = course;
    const isEnrolled = isStudentEnrolled(course?.studentsEnrolled, user?._id);

    const handleShare = () => {
        copy(window.location.href);
        toast.success("Link copied to clipboard")
        if (!navigator.share) {
            toast.error("Your browser doesn't support sharing feature.")
        }
        try {
            navigator.share({ title: course?.courseName, price: course?.price, text: course?.price, url: window.location.href })
        } catch (error) {
            toast.success("sharing cancelled")
        }
    }

    return (
        <>
            <div className={`flex flex-col gap-4 rounded-md bg-richblack-700 p-4 text-richblack-5`}>
                {/* course image */}
                <img src={ThumbnailImage} alt={course?.courseName} className="max-h-[300px] min-h-[180px] w-[400px] overflow-hidden rounded-2xl object-cover md:max-w-full" />
                <div className="px-4">
                    <div className="space-x-3 pb-4 text-3xl font-semibold">Rs. {CurrentPrice}</div>
                    <div className="flex flex-col gap-4">
                        <button className="yellowButton cursor-pointer" onClick={isEnrolled ? () => navigate("/dashboard/enrolled-courses") : handleBuyCourse}>
                            {
                                isEnrolled ? "Go to Course" : "Buy Now"
                            }
                        </button>
                        {
                            (!user || !isEnrolled) && (<button onClick={handleAddToCart} className="blackButton">Add to Cart</button>)
                        }
                    </div>
                    <div>
                        <p className="pb-3 pt-6 text-center text-sm text-richblack-25">30-Day Money-Back Guarantee</p>
                    </div>
                    <div>
                        <p className={`my-2 text-xl font-semibold `}>This Course Includes : </p>
                        <div className="flex flex-col gap-3 text-sm text-caribbeangreen-100">
                            {
                                course?.instructions?.map((item, index) => (
                                    <p className={`flex gap-2`} key={index}>
                                        <BsFillCaretRightFill />
                                        <span>{item}</span>
                                    </p>
                                ))
                            }
                        </div>
                    </div>
                    <div className="text-center">
                        <button className="mx-auto flex items-center gap-2 py-6 text-yellow-100 cursor-pointer" onClick={handleShare}><FaShareSquare /> Share</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CourseDetailsCard