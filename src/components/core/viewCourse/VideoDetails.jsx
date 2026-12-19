import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom"
import { markLectureAsComplete } from "../../../services/operations/courseDetailsAPI";
import { updateCompletedLectures } from "../../../slice/viewCourseSlice";
import IconBtn from "../../common/IconBtn";

const VideoDetails = () => {


    const { courseId, sectionId, subSectionId } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const playerRef = useRef();
    const { token } = useSelector((state) => state.auth);
    const { courseSectionData, courseEntireData, completedLectures } = useSelector((state) => state.viewCourse);
    const [videoData, setVideoData] = useState([]);
    const [videoEnded, setVideoEnded] = useState(false);
    const [loading, setLoading] = useState(false);
    const [previewSource, setPreviewSource] = useState("");


    useEffect(() => {
        const setVideoSpecificDetails = () => {
            if (!courseSectionData.length) {
                return;
            }
            if (!courseId && !sectionId && !subSectionId) {
                navigate('/dashboard/enrolled-courses');
            }
            else {
                // assume all three data are present
                const filteredSection = courseSectionData?.filter((course) => course?._id === sectionId);
                const filteredSubSectionData = filteredSection?.[0]?.subSection.filter((data) => data?._id === subSectionId);
                setVideoData(filteredSubSectionData?.[0])
                setVideoEnded(false);

            }
        }
        setVideoSpecificDetails();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [courseSectionData, courseEntireData, location.pathname])


    const isFirstVideo = () => {
        const currentSectionIndex = courseSectionData?.findIndex((data) => data._id === sectionId)
        const currentSubSectionIndex = courseSectionData[currentSectionIndex].subSection.findIndex((data) => data?._id === subSectionId);
        if (currentSectionIndex === 0 && currentSubSectionIndex === 0) {
            return true;
        }
        else {
            return false;
        }
    }

    const isLastVideo = () => {
        const currentSectionIndex = courseSectionData?.findIndex((data) => data._id === sectionId)
        const currentSubSectionIndex = courseSectionData[currentSectionIndex].subSection.findIndex((data) => data?._id === subSectionId);
        if (currentSectionIndex === courseSectionData?.length - 1 && currentSubSectionIndex === courseSectionData[currentSectionIndex].subSection.length - 1) {
            return true;
        }
        else {
            return false;
        }
    }

    const goToNextVideo = () => {
        const currentSectionIndex = courseSectionData.findIndex((data) => data?._id === sectionId);
        const currentSection = courseSectionData[currentSectionIndex];
        const currentSubSectionIndex = currentSection.subSection.findIndex((data) => data?._id === subSectionId);
        if (currentSubSectionIndex < currentSection.subSection.length - 1) {
            const nextSubSectionId = currentSection.subSection[currentSubSectionIndex + 1]._id;
            navigate(`/view-course/${courseId}/section/${sectionId}/sub-section/${nextSubSectionId}`);
        } else {
            const nextSection = courseSectionData[currentSectionIndex + 1];
            if (nextSection && nextSection.subSection.length > 0) {
                const nextSubSectionId = nextSection.subSection[0]._id;
                navigate(`/view-course/${courseId}/section/${nextSection._id}/sub-section/${nextSubSectionId}`);
            }
        }
    };

    const goToPreviousVideo = () => {
        const currentSectionIndex = courseSectionData.findIndex((data) => data?._id === sectionId);
        const currentSection = courseSectionData[currentSectionIndex];
        const currentSubSectionIndex = currentSection.subSection.findIndex((data) => data?._id === subSectionId);
        if (currentSubSectionIndex > 0) {
            const prevSubSectionId = currentSection.subSection[currentSubSectionIndex - 1]._id;
            navigate(`/view-course/${courseId}/section/${sectionId}/sub-section/${prevSubSectionId}`);
        } else {
            const prevSection = courseSectionData[currentSectionIndex - 1];
            if (prevSection && prevSection.subSection.length > 0) {
                const prevSubSectionId = prevSection.subSection[prevSection.subSection.length - 1]._id;
                navigate(`/view-course/${courseId}/section/${prevSection._id}/sub-section/${prevSubSectionId}`);
            }
        }
    };

    const handleLectureCompletion = async () => {
        setLoading(true);

        try {
            const response = await markLectureAsComplete({ courseId, subSectionId }, token);

            if (response) {
                dispatch(updateCompletedLectures(subSectionId));
            }
        } catch (error) {
            console.error("Error marking lecture as complete:", error);
        } finally {
            setLoading(false);
        }
    };


    if (loading) {
        return (
            <div className="w-full min-h-[calc(100vh-10rem)] flex items-center justify-center">
                <div className="w-16 h-16 border-4 border-richblack-500 border-t-yellow-50 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-5 text-white">
            {
                !videoData ? (
                    <img src={previewSource} alt="Preview" className="h-full w-full rounded-md object-cover" />
                ) : (
                    <div className="relative">
                        <video src={videoData?.videoUrl} ref={playerRef} controls playsInline autoPlay onEnded={() => setVideoEnded(true)} className="w-[1980px] h-[calc(100vh-3.5rem)]" />

                        {
                            videoEnded && (
                                <div style={{ backgroundImage: "linear-gradient(to top, rgb(0, 0, 0), rgba(0,0,0,0.7), rgba(0,0,0,0.5), rgba(0,0,0,0.1)" }} className="full absolute inset-0 z-[100] grid h-full place-content-center font-inter">
                                    <div className="flex flex-col justify-center items-center gap-y-3">
                                        {
                                            !completedLectures.includes(subSectionId) && (
                                                <IconBtn disabled={loading} onClick={() => handleLectureCompletion()} text={!loading ? "Mark As Completed" : "Loading..."} customClasses="text-xl max-w-max px-4 mx-auto" />
                                            )
                                        }

                                        <IconBtn disabled={loading} onClick={() => {
                                            if (playerRef?.current) {
                                                // set the current time of the video to 0
                                                playerRef.current.currentTime = 0;
                                                playerRef.current.play();
                                                setVideoEnded(false)
                                            }
                                        }} text="Rewatch" customClasses="text-xl max-w-max px-4 mx-auto mt-2" />

                                        <div>
                                            {
                                                !isFirstVideo() && (
                                                    <button disabled={loading} onClick={goToPreviousVideo} className="blackButton">Previous</button>
                                                )
                                            }

                                            {
                                                !isLastVideo() && (
                                                    <button disabled={loading} onClick={goToNextVideo} className="blackButton">Next</button>
                                                )
                                            }
                                        </div>
                                    </div>
                                </div>
                            )
                        }
                    </div>
                )
            }

            <h1 className="mt-4 text-3xl font-semibold">{videoData?.title}</h1>
            <p className="pt-2 pb-6">{videoData?.description}</p>
        </div>
    )
}

export default VideoDetails