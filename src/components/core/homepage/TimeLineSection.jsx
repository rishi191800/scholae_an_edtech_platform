import logo1 from '../../../assets/TimeLineLogo/Logo1.svg'
import logo2 from '../../../assets/TimeLineLogo/Logo2.svg'
import logo3 from '../../../assets/TimeLineLogo/Logo3.svg'
import logo4 from '../../../assets/TimeLineLogo/Logo4.svg'
import timelineImage from '../../../assets/Images/TimelineImage.png'

const TimeLineSection = () => {
  const timeline = [
    {
      logo: logo1,
      heading: "Mentorship",
      description: "Weekly live code reviews and career guidance from senior industry mentors."
    },

    {
      logo: logo2,
      heading: "Practical Mastery",
      description: "80% hands-on labs, debugging challenges, and real production case studies."
    },

    {
      logo: logo3,
      heading: "Adaptive Schedule",
      description: "Flexible self-paced lessons designed for students and working professionals."
    },

    {
      logo: logo4,
      heading: "Project Portfolio",
      description: "Graduate with deployed GitHub projects and verified Scholae credentials."
    }
  ]
  return (
    <section>
      <div className="flex flex-col lg:flex-row gap-20 mb-20 mt-8 items-center">
        {/* left section */}
        <div className="lg:w-[45%] flex flex-col gap-14 lg:gap-3">
          {
            timeline.map((ele, i) => (
              // <div key={index} className='flex items-center gap-5 relative'>
              //   {/* dotted line */}
              //   {/* <span className='absolute w-20 h-1 border-2 border-dotted border-gray-200 rotate-90 -bottom-10 -left-4'></span> */}
              //   {/* image */}
              //   <div className='w-[50px] h-[50px] bg-white rounded-full flex items-center justify-center'>
              //     <img src={item.logo} alt={item.logo} />
              //   </div>
              //   {/* paragraph */}
              //   <div>
              //     {/* heading and description */}
              //     <h2 className='font-semibold text-[18px]'>{item.heading}</h2>
              //     <p className='text-base'>{item.description}</p>
              //   </div>
              //    <div
              //   className={`hidden ${
              //     timeline.length - 1 === index ? "hidden" : "lg:block"
              //   }  h-14 border-dotted border-r border-richblack-100 bg-richblack-400/0 w-[26px]`}
              // ></div>
              // </div>
              <div className="flex flex-col lg:gap-3" key={i}>
                <div className="flex gap-6" key={i}>
                  <div className="w-[52px] h-[52px] bg-white rounded-full flex justify-center items-center shadow-[#00000012] shadow-[0_0_62px_0]">
                    <img src={ele.logo} alt="" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-[18px]">{ele.heading}</h2>
                    <p className="text-base">{ele.description}</p>
                  </div>
                </div>
                <div
                  className={`hidden ${timeline.length - 1 === i ? "hidden" : "lg:block"
                    }  h-14 border-dotted border-r border-richblack-100 bg-richblack-400/0 w-[26px]`}
                ></div>
              </div>
            ))
          }
        </div>
        {/* right section */}
        {/* <div className="relative w-fit h-fit shadow-blue-200 shadow-[0px_0px_30px_0px]">
          bottom part
          <div className='absolute left-[50%] bottom-0 translate-x-[-50%] translate-y-[50%] bg-caribbeangreen-700 flex lg:flex-row flex-col text-white uppercase py-5 px-3 gap-4 lg:gap-0 lg:py-10'>
            <div className="flex gap-5 items-center lg:border-r border-caribbeangreen-300 px-7 lg:px-14">
              <p className="text-3xl font-bold w-[75px]">10</p>
              <p className="text-caribbeangreen-300 text-sm w-[75px]">Years experiences</p>
            </div>

            <div className='flex gap-5 items-center lg:px-14 px-7'>
              <p className='text-3xl font-bold w-[75px]'>250</p>
              <p className='text-caribbeangreen-300 text-sm w-[75px]'>Types of Courses</p>
            </div>
          </div>
          image
          <img src={timelineImage} alt="Timeline Image" className="shadow-white shadow-[20px_20px_0px_0px] object-cover h-[400px] lg:h-fit" />
        </div> */}
        <div className="lg:col-span-7 relative pb-12 w-full h-full">
          <div className="rounded-2xl bg-richblack-900 border border-slate-200 p-6 sm:p-8 shadow-2xl overflow-hidden">
            {/* Custom SVG Developer Desk & Analytics Illustration */}
            <svg viewBox="0 0 520 300" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Developer workspace analytics illustration">
              <rect x="0" y="0" width="520" height="300" rx="14" fill="#000814" />
              {/* Monitor Frame */}
              <rect x="44" y="24" width="432" height="224" rx="12" fill="#161D29" stroke="#2C333F" strokeWidth = "2" />
              {/* Top Nav inside Monitor */}
              <rect x="64" y="42" width="120" height="10" rx="5" fill="#2C333F" />
              <rect x="380" y="42" width="76" height="10" rx="5" fill="#FFD60A" fillOpacity="0.85" />

              {/* Analytics Bar Chart Card */}
              <rect x="64" y="70" width="210" height="156" rx="10" fill="#000814" stroke="#2C333F" />
              <text x="80" y="94" fill="#F1F2FF" fontSize="11" fontFamily="Inter, sans-serif" fontWeight = "600">Skill Growth Velocity</text>
              <rect x="82" y="168" width="20" height="40" rx="4" fill="#2C333F" />
              <rect x="114" y="148" width="20" height="60" rx="4" fill="#1FA2FF" />
              <rect x="146" y="132" width="20" height="76" rx="4" fill="#12D8FA" />
              <rect x="178" y="114" width="20" height="94" rx="4" fill="#A6FFCB" />
              <rect x="210" y="100" width="20" height="108" rx="4" fill="#FFD60A" />

              {/* Right Mentor & Certificate Card */}
              <rect x="290" y="70" width="166" height="74" rx="10" fill="#000814" stroke="#2C333F" />
              <circle cx="316" cy="107" r="14" fill="#FFD60A" fillOpacity = "0.2" stroke="#FFD60A" />
              <text x="316" y="111" textAnchor="middle" fill="#FFD60A" fontSize = "11" fontWeight = "700">98%</text>
              <text x="340" y="102" fill="#F1F2FF" fontSize = "10.5" fontWeight = "600">Placement Ready</text>
              <text x="340" y="118" fill="#838894" fontSize = "9.5">Mock Interviews Passed</text>

              <rect x="290" y="156" width="166" height="70" rx="10" fill="#000814" stroke="#2C333F" />
              <text x="306" y="182" fill="#06D6A0" fontSize = "10.5" fontFamily="monospace">✓ 14 Projects Deployed</text>
              <rect x="306" y="196" width="130" height="8" rx="4" fill="#2C333F" />
              <rect x="306" y="196" width="104" height="8" rx="4" fill="#06D6A0" />
            </svg>
          </div>

          {/* Overlapping Dark Emerald Green (#014A32) Stats Bar */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] sm:w-[82%] bg-[#014A32] text-white rounded-xl py-5 px-6 sm:px-8 shadow-2xl grid grid-cols-2 divide-x divide-caribbeangreen-700/80">
            <div className="flex items-center justify-center gap-3 sm:gap-4 pr-3">
              <span className="text-2xl sm:text-4xl font-extrabold">10+</span>
              <span className="text-[11px] sm:text-xs uppercase tracking-wider text-emerald-200 leading-snug">
                Years of<br />Excellence
              </span>
            </div>
            <div className="flex items-center justify-center gap-3 sm:gap-4 pl-3">
              <span className="text-2xl sm:text-4xl font-extrabold">250+</span>
              <span className="text-[11px] sm:text-xs uppercase tracking-wider text-emerald-200 leading-snug">
                Industry<br />Courses
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TimeLineSection
