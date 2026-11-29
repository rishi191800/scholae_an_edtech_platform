import { Swiper, SwiperSlide } from "swiper/react";
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import { FreeMode, Navigation } from "swiper/modules";
import CourseCard from "./CourseCard";

const CourseSlider = ({ Courses }) => {
    return (
        <div>
            {
                Courses?.length ? (
                    <Swiper className="mySwiper max-h-[30rem]" loop={true} slidesPerView={1} spaceBetween={200} modules={[FreeMode, Navigation]} breakpoints={{1024: {slidesPerView: 3}}}>
                        {
                            Courses.map((course) => (
                                <SwiperSlide key={course._id}>
                                    <CourseCard course={course} Height={`h-[250px]`} />
                                </SwiperSlide>
                            ))
                        }
                    </Swiper>
                ) : (
                    <p className="text-xl text-richblack-5">No courses found</p>
                )
            }
        </div>
    );
};

export default CourseSlider;