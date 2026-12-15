import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import ReactStarsRating from "react-awesome-stars-rating";
import { useEffect, useState } from "react";
import { getAllRatings } from "../../services/operations/ratingAndReviewsAPI";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
const ReviewSlider = () => {
    const [reviews, setReviews] = useState([]);
    useEffect(() => {
        const fetchAllReviews = async () => {
            try {
                const result = await getAllRatings();
                setReviews(result || []);
            } catch (error) {
                console.log(error);
            }
        };
        fetchAllReviews();
    }, []);
    
    return (
        <section className="w-full py-10">
            {/* Heading */}
            <div className="mb-12 text-center">
                <p className="mb-3 text-sm font-bold uppercase tracking-[4px] text-yellow-50">Testimonials</p>
                <h2 className="text-3xl font-bold text-richblack-5 md:text-4xl">What Our Students Say</h2>
                <p className="mx-auto mt-4 max-w-[600px] text-richblack-300">Discover how our courses are helping students build skills and achieve their career goals.</p>
            </div>
            {/* Slider */}
            <div className="w-full">
                <Swiper
                    slidesPerView={1}
                    spaceBetween={25}
                    loop={reviews.length > 3}
                    modules={[Autoplay, Pagination]}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    pagination={{
                        clickable: true,
                    }}
                    breakpoints={{
                        640: {
                            slidesPerView: 1,
                        },
                        768: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 3,
                        },
                    }} className="review-swiper !pb-16">
                    {reviews.map((review, index) => {
                        const user = review?.user[index];
                        const name = `${user?.firstName || ""} ${user?.lastName || ""}`.trim();
                        const reviewText = review?.review || "";
                        const displayReview =
                            reviewText.split(" ").length > 25 ? reviewText.split(" ").slice(0, 25).join(" ") + "..." : reviewText;
                        return (
                            <SwiperSlide key={review?._id || index} className="!h-auto">
                                <div className="group relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl border border-richblack-700 bg-gradient-to-br from-richblack-800 to-richblack-900 p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-yellow-50/50">
                                    {/* Quote */}
                                    <FaQuoteLeft className="absolute right-6 top-6 text-5xl text-richblack-700/50" />
                                    {/* Profile */}
                                    <div className="relative z-10 flex items-center gap-4">
                                        <img src={user?.image || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name || "Student")}`} alt={name} className="h-14 w-14 rounded-full border-2 border-yellow-50 object-cover" />
                                        <div className="min-w-0">
                                            <h3 className="font-semibold text-richblack-5">{name || "Anonymous Student"}</h3>
                                            <p className="mt-1 truncate text-xs text-richblack-300">{review?.course?.courseName || "Course Review"}</p>
                                        </div>
                                    </div>
                                    {/* Review */}
                                    <div className="my-8 flex-1">
                                        <p className="text-sm leading-7 text-richblack-100">"{displayReview}"</p>
                                    </div>
                                    {/* Rating */}
                                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-richblack-700 pt-5">
                                        <div className="flex items-center gap-2">
                                            <FaStar className="text-yellow-50" />
                                            <span className="text-xl font-bold text-yellow-50">{Number(review?.rating || 0).toFixed(1)}</span>
                                            <span className="text-xs text-richblack-400">/ 5</span>
                                        </div>
                                        <ReactStarsRating
                                            count={5}
                                            starSize={19}
                                            isEditable={false}
                                            value={Number(review?.rating || 0)}
                                            color="#424854"
                                            activeColor="#FFD700"
                                        />
                                    </div>
                                </div>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>
                {reviews.length === 0 && (
                    <p className="py-10 text-center text-richblack-300">No reviews available yet.</p>
                )}
            </div>
        </section>
    );
};

export default ReviewSlider;