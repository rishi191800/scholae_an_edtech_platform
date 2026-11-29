import logo1 from '../../../assets/TimeLineLogo/Logo1.svg'
import logo2 from '../../../assets/TimeLineLogo/Logo2.svg'
import logo3 from '../../../assets/TimeLineLogo/Logo3.svg'
import logo4 from '../../../assets/TimeLineLogo/Logo4.svg'
import timelineImage from '../../../assets/Images/TimelineImage.png'

const TimeLineSection = () => {
  const timeline = [
    {
      logo: logo1,
      heading: "Leadership",
      description: "Fully commited to the success company"
    },

    {
      logo: logo2,
      heading: "Leadership",
      description: "Fully commited to the success company"
    },

    {
      logo: logo3,
      heading: "Leadership",
      description: "Fully commited to the success company"
    },

    {
      logo: logo4,
      heading: "Leadership",
      description: "Fully commited to the success company"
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
        <div className="relative w-fit h-fit shadow-blue-200 shadow-[0px_0px_30px_0px]">
          {/* bottom part */}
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
          {/* image */}
          <img src={timelineImage} alt="Timeline Image" className="shadow-white shadow-[20px_20px_0px_0px] object-cover h-[400px] lg:h-fit" />
        </div>
      </div>
    </section>
  )
}

export default TimeLineSection
