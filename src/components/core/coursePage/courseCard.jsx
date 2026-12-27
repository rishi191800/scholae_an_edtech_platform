import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, Star, Users } from "lucide-react";
import RatingStars from "../../common/RatingStars";
import GetAvgRating from "../../../utils/avgRating";

const CourseCard = ({ course }) => {
    const instructorName = [
        course?.instructor?.firstName,
        course?.instructor?.lastName,
    ]
        .filter(Boolean)
        .join(" ") || "Scholae Instructor";

    const instructorAvatar =
        course?.instructor?.image ||
        `https://api.dicebear.com/5.x/initials/svg?seed=${encodeURIComponent(instructorName)}`;

    const studentsCount = course?.studentsEnrolled?.length || 0;
    const reviewCount = course?.ratingAndReviews?.length || 0;

    const populatedReviews = Array.isArray(course?.ratingAndReviews)
        ? course.ratingAndReviews.filter((item) => typeof item?.rating === "number")
        : [];
    const avgRating =
        populatedReviews.length > 0 ? GetAvgRating(populatedReviews) : null;

    const formattedPrice =
        Number(course?.price) === 0
            ? "Free"
            : `₹${Number(course?.price || 0).toLocaleString("en-IN")}`;

    return (
        <div>
            <Link to={`/course/${course?._id}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-richblack-700 bg-richblack-800 transition-all duration-300 hover:-translate-y-1 hover:border-yellow-100/60 hover:shadow-[0_14px_34px_rgba(0,0,0,0.45)]" >
                {/* Thumbnail Header */}
                <div className="relative aspect-video w-full overflow-hidden bg-richblack-900">
                    {course?.thumbnail ? (
                        <img
                            src={course.thumbnail}
                            alt={course?.courseName || "Course thumbnail"}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center bg-richblack-900 text-richblack-400">
                            <BookOpen className="h-10 w-10" />
                        </div>
                    )}

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-richblack-900/90 via-richblack-900/20 to-transparent" />

                    {/* Category Badge */}
                    {course?.category?.name && (
                        <span className="absolute top-3 left-3 rounded-full border border-richblack-600/80 bg-richblack-900/85 px-3 py-1 text-xs font-medium text-yellow-50 backdrop-blur-md">
                            {course.category.name}
                        </span>
                    )}

                    {/* Enrolled Count Pill */}
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-richblack-600/80 bg-richblack-900/85 px-2.5 py-1 text-xs font-medium text-richblack-100 backdrop-blur-md">
                        <Users className="h-3.5 w-3.5 text-caribbeangreen-200" />
                        {studentsCount} {studentsCount === 1 ? "Learner" : "Learners"}
                    </span>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                    <div className="flex flex-col gap-2">
                        <h2 className="line-clamp-2 text-lg font-bold leading-snug text-richblack-5 transition-colors duration-200 group-hover:text-yellow-50">
                            {course?.courseName}
                        </h2>

                        <p className="line-clamp-2 text-sm leading-relaxed text-richblack-300">
                            {course?.courseDescription}
                        </p>

                        {/* Instructor */}
                        <div className="mt-1 flex items-center gap-2.5">
                            <img
                                src={instructorAvatar}
                                alt={instructorName}
                                className="h-7 w-7 rounded-full border border-richblack-600 object-cover"
                            />
                            <span className="truncate text-xs font-medium text-richblack-100">
                                {instructorName}
                            </span>
                        </div>
                    </div>

                    {/* Rating & Price Footer */}
                    <div className="flex items-center justify-between gap-3 border-t border-richblack-700/80 pt-3.5">
                        <div className="flex items-center gap-2 text-xs">
                            {avgRating !== null ? (
                                <>
                                    <span className="font-semibold text-yellow-50">
                                        {avgRating}
                                    </span>
                                    <RatingStars Review_Count={avgRating} Star_Size={14} />
                                    <span className="text-richblack-400">
                                        ({reviewCount})
                                    </span>
                                </>
                            ) : (
                                <span className="inline-flex items-center gap-1.5 text-richblack-200">
                                    <Star className="h-3.5 w-3.5 fill-yellow-100 text-yellow-100" />
                                    {reviewCount > 0
                                        ? `${reviewCount} ${reviewCount === 1 ? "Review" : "Reviews"}`
                                        : "New Course"}
                                </span>
                            )}
                        </div>

                        <div className="flex items-center gap-2.5">
                            <span
                                className={`text-lg font-bold ${Number(course?.price) === 0
                                    ? "text-caribbeangreen-200"
                                    : "text-richblack-5"
                                    }`}
                            >
                                {formattedPrice}
                            </span>
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-richblack-600 bg-richblack-900 text-richblack-200 transition-all duration-200 group-hover:border-yellow-50 group-hover:bg-yellow-50 group-hover:text-richblack-900">
                                <ArrowUpRight className="h-4 w-4" />
                            </span>
                        </div>
                    </div>
                </div>
            </Link>
        </div>
    );
};

export default CourseCard;
