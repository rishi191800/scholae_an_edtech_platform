import HighlightText from "./HighlightText";
import knowYourProgress from '../../../assets/Images/Know_your_progress.png';
import compareWithOthers from '../../../assets/Images/Compare_with_others.png'
import planYourLesson from '../../../assets/Images/Plan_your_lessons.png'
import CTAButton from "./CTAButton";
const LearningSection = () => {
  return (
    <div className="mt-[130px] mb-10">
      <div className="flex flex-col gap-5 items-center">
        <div className="text-4xl font-semibold">
          <p>Your swiss knife for </p>
          <HighlightText text={"learning any language"} />
        </div>
        <p className="text-center text-richblack-700 font-medium lg:w-[75%] mx-auto leading-6 text-base mt-3">Using spin making learning multiple languages easy. with 20+ languages realistic voice-over, progress tracking, custom schedule and more.</p>
        <div className="flex flex-col lg:flex-row items-center justify-center mt-8 lg:mt-0">
          <img src={knowYourProgress} alt="" className="object-contain  lg:-mr-32 " />
          <img src={compareWithOthers} alt="" className="object-contain lg:-mb-10 lg:-mt-0 -mt-12" />
          <img src={planYourLesson} alt="" className="object-contain  lg:-ml-36 lg:-mt-5 -mt-16" />
        </div>
        <div>
          <CTAButton active={true} timezonel to={"/signup"} text={"Learn More"} />
        </div>
      </div>
    </div>
  )
}

export default LearningSection
