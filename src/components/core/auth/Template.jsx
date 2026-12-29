import { useSelector } from "react-redux"

import frameImg from "../../../assets/Images/frame.png"
import LoginForm from "./LoginForm"
import SignupForm from "./SignupForm"
import AuthVisualFrame from "./AuthVisualFrame"

function Template({ title, description1, description2, image, formType }) {
  const { loading } = useSelector((state) => state.auth)

  if (loading) {
    return (
      <div className="w-full min-h-[calc(100vh-10rem)] flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-richblack-500 border-t-yellow-50 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center">
      {loading ? (
        <div className="spinner"></div>
      ) : (
        <div className="mx-auto flex w-11/12 max-w-maxContent flex-col-reverse justify-between gap-y-12 py-12 md:flex-row md:gap-y-0 md:gap-x-12">
          <div className="mx-auto w-11/12 max-w-[450px] md:mx-0">
            <h1 className="text-[1.875rem] font-semibold leading-[2.375rem] text-richblack-5">
              {title}
            </h1>
            <p className="mt-4 text-[1.125rem] leading-[1.625rem]">
              <span className="text-richblack-100">{description1}</span>{" "}
              <span className="font-edu-sa font-bold italic text-blue-100">
                {description2}
              </span>
            </p>
            {/* demo user id and password */}
            <div className="flex flex-col gap-3 mt-5">
              {/* for students */}
              <div className="flex items-center justify-center gap-3">
                <p className="text-[0.875rem] text-richblack-100">
                  <span className="font-bold">Demo User ID:</span> student@scholae.com
                </p>
                <p className="text-[0.875rem] text-richblack-100">
                  <span className="font-bold">Demo Password:</span> 123456
                </p>
              </div>
              {/* for instructors */}
              <div className="flex items-center justify-center gap-3">
                <p className="text-[0.875rem] text-richblack-100">
                  <span className="font-bold">Demo User ID:</span> instructor@scholae.com
                </p>
                <p className="text-[0.875rem] text-richblack-100">
                  <span className="font-bold">Demo Password:</span> 123456
                </p>
              </div>
              {/* for admins */}
              <div className="flex items-center justify-center gap-3">
                <p className="text-[0.875rem] text-richblack-100">
                  <span className="font-bold">Demo User ID:</span> admin@scholae.com
                </p>
                <p className="text-[0.875rem] text-richblack-100">
                  <span className="font-bold">Demo Password:</span> 123456
                </p>
              </div>
              <p className="text-sm text-pink-200">
                Note: Please use the above credentials to log in as a demo user. You can explore the platform and its features without creating a new account.
              </p>
            </div>
            {formType === "signup" ? <SignupForm /> : <LoginForm />}
          </div>
          <div className="relative mx-auto w-11/12 max-w-[460px] md:mx-0">
            {/* <img src={frameImg} alt="Pattern" width={558} height={504} loading="lazy"/> 
            <img src={image} alt="Students" width={558} height={504} loading="lazy" className="absolute -top-4 right-4 z-10" /> */}
            <AuthVisualFrame formType={formType} />
          </div>
        </div>
      )}
    </div>
  )
}

export default Template
