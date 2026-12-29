import React from 'react'
import { FooterLink2 } from '../../data/footer-links'
import { Link } from 'react-router-dom'
import { FaFacebook, FaGoogle, FaTwitter, FaYoutube } from "react-icons/fa";
import logo from "../../assets/Logo/Scholae_logo.png";
const BottomFooter = ["Privacy Policy", "Cookie Policy", "Terms"];
const Resources = ["Articles", "Blog", "Chart Sheet", "Code challenges", "Docs", "Projects", "Videos", "Workspaces"];
const Plans = ["Paid memberships", "For students", "Business solutions"];
const Community = ["Forums", "Chapters", "Events"];

const Footer = () => {
  const date = new Date();
  const year = date.getFullYear();
  return (
    <div className='bg-richblack-800'>
      <div className="flex lg:flex-row gap-8 items-center justify-between w-11/12 max-w-maxContent text-richblack-400 leading-6 mx-auto relative py-14">
        <div className="border-b w-[100%] flex flex-col lg:flex-row pb-5 border-richblack-700">
          {/* section 1 */}
          <div className="lg:w-[50%] flex flex-wrap flex-row justify-between lg:border-r lg:border-richblack-700 pl-3 lg:pr-5 gap-3">
            <div className="w-[30%] flex flex-col gap-3 lg:w-[30%] mb-7 lg:pl-0">
              <img src={logo} alt="Scholae Logo" className="h-11 w-fit object-contain" />
              <h1 className="text-richblack-50 font-semibold text-[16px]">Company</h1>
              <div className="flex flex-col gap-2">
                {
                  ["About", "Careers", "Affiliates"].map((data, index) => (
                    <div key={index} className="text-[14px] cursor-pointer hover:text-richblack-50 transition-all duration-200">
                      <Link to={data.toLowerCase()}>{data}</Link>
                    </div>
                  ))
                }
              </div>
              <div className="flex gap-3 text-lg">
                <FaFacebook />
                <FaGoogle />
                <FaTwitter />
                <FaYoutube />
              </div>
              <div></div>
            </div>

            <div className="w-[48%] lg:w-[30%] mb-7 lg:pl-0">
              <h1 className="text-richblack-50 font-semibold text-[16px]">Recources</h1>
              <div className="flex flex-col gap-2 mt-2">
                {
                  Resources.map((data, index) => (
                    <div key={index} className="text-[14px] cursor-pointer hover:text-richblack-50 transition-all duration-200">
                      <Link to={data.split(" ").join("-").toLowerCase()}>{data}</Link>
                    </div>
                  ))
                }
              </div>
              <h1 className="text-richblack-50 font-semibold text-[16px] mt-7">Support</h1>
              <div className="text-[14px] cursor-pointer hover:text-richblack-50 transition-all duration-200 mt-2">
                <Link to={"/help-center"}>Help Center</Link>
              </div>
            </div>
            <div className="w-[48%] lg:w-[30%] mb-7 lg:pl-0">
              <h1 className="text-richblack-50 font-semibold text-[16px]">Plans</h1>
              <div className="flex flex-col gap-2 mt-2">
                {
                  Plans.map((data, index) => (
                    <div key={index} className="text-[14px] cursor-pointer hover:text-richblack-50 transition-all duration-200">
                      <Link to={data.split(" ").join("-").toLowerCase()}>{data}</Link>
                    </div>
                  ))
                }
              </div>
              <h1 className="text-richblack-50 font-semibold text-[16px] mt-7">Community</h1>

              <div className="flex flex-col gap-2 mt-2">
                {
                  Community.map((data, index) => (
                    <div key={index} className="text-[14px] cursor-pointer hover:text-richblack-50 transition-all duration-200">
                      <Link to={data.split(" ").join("-").toLowerCase()}>{data}</Link>
                    </div>
                  ))
                }
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div className="lg:w-[50%] flex flex-wrap flex-row justify-between pl-3 lg:pl-5 gap-3">
            {
              FooterLink2.map((data, index) => (
                <div key={index} className="w-[48%] lg:w-[30%] mb-7 lg:pl-0">
                  <h1 className="text-richblack-50 font-semibold text-[16px]">{data.title}</h1>
                  <div className="flex flex-col gap-2 mt-2">
                    {
                      data.links.map((link, index) => (
                        <div key={index} className="text-[14px] cursor-pointer hover:text-richblack-50 transition-all duration-200">
                          <Link to={link.link}>{link.title}</Link>
                        </div>
                      ))
                    }
                  </div>
                </div>
              ))
            }
          </div>
        </div>
      </div>

      <div className="flex flex-row items-center justify-between w-11/12 max-w-maxContent text-richblack-400 mx-auto  pb-14 text-sm">
        <div className="flex justify-between lg:items-start items-center flex-col lg:flex-row gap-3 w-full">
          <div className="flex flex-row">
            {
              BottomFooter.map((data, index) => (
                <div key={index} className={` ${BottomFooter.length - 1 === index ? "" : "border-r border-richblack-700 cursor-pointer hover:text-richblack-50 transition-all duration-200"} px-3 `}>
                  <Link to={data.split(" ").join("-").toLowerCase()}>{data}</Link>
                </div>
              ))
            }
          </div>
          <div className="text-center">Made by Rishikesh Kumar under the guidance of code Help - Love Babbar © {year} Scholae - An EdTech Platform</div>
        </div>
      </div>
    </div>
  );
};

export default Footer
