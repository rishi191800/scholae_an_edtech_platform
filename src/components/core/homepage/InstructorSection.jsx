import instructor from '../../../assets/Images/Instructor.png'
import HighlightText from './HighlightText'
import CTAButton from './CTAButton'

const InstructorSection = () => {
  return (
    <div>
      <div className="flex flex-col lg:flex-row gap-20 items-center">
            {/* left image section */}
            <div className='lg:w-[50%]'>
                <img src={instructor} alt="Instructor" className="shadow-white shadow-[-20px_-20px_0_0]" />
            </div>
            {/* right section */}
            <div className='lg:w-[50%] flex flex-col gap-10'>
                <div className='text-4xl font-semibold lg:w-[50%]'>
                    <p>Become an <HighlightText text={"Instructor"} /> </p>
                </div>
                <p className="font-medium text-[16px] text-justify w-[90%] text-richblack-300">Instructors from around the world teach millions of students on StudyNotion. We provide the tools and skills to teach what you love.</p>
                <CTAButton active={true} text={"Start teching today"} to={"/signup "} />
            </div>
      </div>
    </div>
  )
}

export default InstructorSection
