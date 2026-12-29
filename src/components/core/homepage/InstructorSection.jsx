import instructor from '../../../assets/Images/Instructor.png'
import HighlightText from './HighlightText'
import CTAButton from './CTAButton'

const InstructorSection = () => {
  return (
    <div>
      <div className="flex flex-col lg:flex-row gap-20 items-center">
        {/* left image section */}
        <div className='lg:w-[50%]'>
          {/* <img src={instructor} alt="Instructor" className="shadow-white shadow-[-20px_-20px_0_0]" /> */}
          <div className = "relative max-w-lg mx-auto lg:mx-0 w-full">
            <div className = "rounded-2xl bg-richblack-800 border border-richblack-700 p-6 shadow-[-14px_-14px_0px_0px_#F1F2FF]">
              <div className = "flex items-center justify-between pb-4 mb-4 border-b border-richblack-700">
                <div className = "flex items-center gap-3">
                  <div className = "w-11 h-11 rounded-full bg-gradient-to-tr from-yellow-50 to-[#12D8FA] text-richblack-900 font-extrabold text-sm flex items-center justify-center">RK</div>
                  <div>
                    <p className = "text-sm font-bold text-richblack-5">Prof. R. Kumar</p>
                    <p className = "text-xs text-richblack-300">Verified Scholae Educator</p>
                  </div>
                </div>
                <span className = "px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#06D6A0]/15 text-[#06D6A0]">
                  Top Mentor
                </span>
              </div>

              {/* Teaching Dashboard Metrics */}
              <div className = "grid grid-cols-2 gap-3 mb-4">
                <div className = "p-3.5 rounded-xl bg-richblack-900 border border-richblack-700">
                  <p className = "text-[11px] text-richblack-300">Total Students</p>
                  <p className = "text-xl font-bold text-richblack-5 mt-1">18,420</p>
                </div>
                <div className = "p-3.5 rounded-xl bg-richblack-900 border border-richblack-700">
                  <p className = "text-[11px] text-richblack-300">Instructor Rating</p>
                  <p className = "text-xl font-bold text-yellow-50 mt-1">4.95 ★</p>
                </div>
              </div>

              <div className = "p-4 rounded-xl bg-richblack-900 border border-richblack-700 flex items-center justify-between">
                <div>
                  <p className = "text-xs font-semibold text-richblack-5">Course Builder Studio</p>
                  <p className = "text-[11px] text-richblack-300 mt-0.5">HD Video Hosting • Quiz Engine • Payouts</p>
                </div>
                <i data-lucide="video" className = "w-5 h-5 text-[#12D8FA]"></i>
              </div>
            </div>
          </div>
        </div>
        {/* right section */}
        <div className='lg:w-[50%] flex flex-col gap-10'>
          <div className='text-4xl font-semibold lg:w-[50%]'>
            <p>Tech on <HighlightText text={"Scholae"} /> </p>
          </div>
          <p className="font-medium text-[16px] text-justify w-[90%] text-richblack-300">Educators and industry engineers from around the world inspire thousands of learners on Scholae. We provide the studio tools, interactive lab infrastructure, and global reach to share what you love.</p>
          <CTAButton active={true} text={"Start Teaching Today"} to={"/signup "} />
        </div>
      </div>
    </div>
  )
}

export default InstructorSection
