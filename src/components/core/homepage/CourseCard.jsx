import { Network, User } from 'lucide-react'

const CourseCard = ({ courseData, currentCard, setCurrentCard }) => {
    return (
        <div className={`w-[360px] lg:w-[30%] ${currentCard === courseData?.heading ? "bg-white shadow-[12px_12px_0_0] shadow-yellow-50" : "bg-richblack-800"}  text-richblack-25 h-[300px] box-border cursor-pointer`} onClick={() => setCurrentCard(courseData?.heading)}>
            <div className="border-b-[2px] border-richblack-400 border-dashed h-[80%] p-6 flex flex-col gap-3">
                <div className={` ${currentCard === courseData?.heading && "text-richblack-800"} font-semibold text-[20px]`}>
                    {courseData?.heading}
                </div>

                <div className="text-richblack-400">{courseData?.description}</div>
            </div>

            <div className={`flex justify-between ${currentCard === courseData?.heading ? "text-blue-300" : "text-richblack-300"} px-6 py-3 font-medium`}>
                {/* Level */}
                <div className="flex items-center gap-2 text-[16px]">
                    <User />
                    <p>{courseData?.level}</p>
                </div>

                {/* Flow Chart */}
                <div className="flex items-center gap-2 text-[16px]">
                    <Network />
                    <p>{courseData?.lessionNumber} Lession</p>
                </div>
            </div>
        </div>
    )
}

export default CourseCard
